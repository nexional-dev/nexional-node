// Genera src/generated/* a partir de openapi/openapi-v1.json.
// Uso: node scripts/generate.mjs   (no edites a mano los ficheros generados)
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const spec = JSON.parse(readFileSync(join(root, "openapi/openapi-v1.json"), "utf8"));
const outDir = join(root, "src/generated");
mkdirSync(outDir, { recursive: true });

const HEADER = "// Generado por scripts/generate.mjs desde openapi/openapi-v1.json. No editar a mano.\n";
const schemas = spec.components.schemas;

const RENAMES = { Error: "ErrorResponse" }; // no ocultar el Error global
const typeName = (ref) => RENAMES[ref.split("/").pop()] ?? ref.split("/").pop().replace(/[^A-Za-z0-9]+/g, " ").trim().split(" ")
  .map((p) => p[0].toUpperCase() + p.slice(1)).join("");
const pascal = (s) => s.split(/[^A-Za-z0-9]+/).filter(Boolean).map((p) => p[0].toUpperCase() + p.slice(1)).join("");
const camel = (s) => { const p = pascal(s); return p[0].toLowerCase() + p.slice(1); };
const validIdent = (k) => /^[A-Za-z_$][A-Za-z0-9_$]*$/.test(k);
const propKey = (k) => (validIdent(k) ? k : JSON.stringify(k));
const doc = (text, indent = "") => {
  if (!text) return "";
  const lines = String(text).replace(/\*\//g, "*\\/").split("\n");
  return `${indent}/**\n${lines.map((l) => `${indent} * ${l}`.trimEnd()).join("\n")}\n${indent} */\n`;
};
let refPrefix = "";
const resolve = (s) => (s && s.$ref ? schemas[s.$ref.split("/").pop()] : s);

function tsType(s, indent = "") {
  if (!s || Object.keys(s).length === 0) return "unknown";
  if (s.$ref) return refPrefix + typeName(s.$ref);
  if (s.const !== undefined) return JSON.stringify(s.const);
  if (s.enum) return s.enum.map((v) => JSON.stringify(v)).join(" | ");
  if (s.anyOf || s.oneOf) {
    const parts = [...new Set((s.anyOf || s.oneOf).map((x) => tsType(x, indent)))];
    return parts.map((p) => (p.includes("=>") ? `(${p})` : p)).join(" | ");
  }
  if (Array.isArray(s.type)) return s.type.map((t) => tsType({ ...s, type: t }, indent)).join(" | ");
  switch (s.type) {
    case "string": return "string";
    case "integer": case "number": return "number";
    case "boolean": return "boolean";
    case "null": return "null";
    case "array": {
      const inner = tsType(s.items, indent);
      return /[|&\s]/.test(inner) && !inner.startsWith("{") ? `Array<${inner}>` : `${inner}[]`;
    }
    case "object": case undefined: {
      if (s.properties) return objectLiteral(s, indent);
      const ap = s.additionalProperties;
      const value = ap && typeof ap === "object" ? tsType(ap, indent) : "unknown";
      if (s.propertyNames && s.propertyNames.enum) {
        return `Partial<Record<${s.propertyNames.enum.map((v) => JSON.stringify(v)).join(" | ")}, ${value}>>`;
      }
      return `Record<string, ${value}>`;
    }
    default: return "unknown";
  }
}

function objectLiteral(s, indent = "") {
  const req = new Set(s.required || []);
  const inner = indent + "  ";
  const lines = Object.entries(s.properties).map(([k, v]) => {
    const d = v.description || resolve(v)?.description;
    return `${doc(d, inner)}${inner}${propKey(k)}${req.has(k) ? "" : "?"}: ${tsType(v, inner)};`;
  });
  if (s.additionalProperties && s.additionalProperties !== false) {
    lines.push(`${inner}[key: string]: unknown;`);
  }
  return `{\n${lines.join("\n")}\n${indent}}`;
}

// ---- Modelos ----
let types = HEADER + "/* eslint-disable */\n\n";
for (const name of Object.keys(schemas).sort()) {
  const s = schemas[name];
  const tn = typeName(name);
  if (s.type === "object" && s.properties) {
    types += `${doc(s.description)}export interface ${tn} ${objectLiteral(s)}\n\n`;
  } else {
    types += `${doc(s.description)}export type ${tn} = ${tsType(s)};\n\n`;
  }
}

// ---- Operaciones ----
refPrefix = "T.";
const ops = [];
for (const [path, item] of Object.entries(spec.paths)) {
  for (const [method, op] of Object.entries(item)) {
    if (!op.operationId) continue;
    const params = (op.parameters || []).map((p) => (p.$ref ? spec.components.parameters[p.$ref.split("/").pop()] : p));
    const pathParams = [...path.matchAll(/\{([^}]+)\}/g)].map((m) => params.find((p) => p.in === "path" && p.name === m[1]));
    const query = params.filter((p) => p.in === "query");
    const idem = params.some((p) => p.in === "header" && p.name.toLowerCase() === "idempotency-key");
    const bodySchema = op.requestBody?.content?.["application/json"]?.schema;
    if (bodySchema && query.length) throw new Error(`${op.operationId}: query y body a la vez no soportado`);
    const okCode = Object.keys(op.responses).filter((c) => c.startsWith("2")).sort()[0];
    const okSchema = op.responses[okCode]?.content?.["application/json"]?.schema;
    const resp = okSchema ? tsType(okSchema) : "void";
    let page = null;
    const r = resolve(okSchema);
    if (r?.properties) {
      const itemsKey = ["data", "items"].find((k) => r.properties[k]?.type === "array");
      const next = ["next_cursor", "next_offset"].find((k) => r.properties[k]);
      const param = next === "next_cursor" ? "cursor" : "offset";
      if (itemsKey && next && query.some((q) => q.name === param)) {
        page = { itemsKey, nextKey: next, param, item: tsType(r.properties[itemsKey].items) };
      }
    }
    ops.push({ id: op.operationId, method: method.toUpperCase(), path, op, pathParams, query, idem, bodySchema,
      bodyRequired: !!op.requestBody?.required, resp, page });
  }
}
ops.sort((a, b) => a.id.localeCompare(b.id));

let client = HEADER + `import type * as T from "./types.js";
import type { RequestOptions, Requester } from "../core.js";
import { PagePromise } from "../pagination.js";

`;
for (const o of ops) {
  if (o.query.length) {
    const req = o.query.filter((q) => q.required);
    const fields = o.query.map((q) => `${doc(q.description || q.schema?.description, "  ")}  ${propKey(q.name)}${q.required ? "" : "?"}: ${tsType(q.schema, "  ")};`);
    client += `export interface ${pascal(o.id)}Params {\n${fields.join("\n")}\n}\n\n`;
    o.queryRequired = req.length > 0;
  }
}

client += `/** Métodos de la API REST v1. Cada nombre es el \`operationId\` estable del contrato. */
export abstract class GeneratedClient {
  protected abstract readonly requester: Requester;

`;
for (const o of ops) {
  const args = o.pathParams.map((p) => `${camel(p.name)}: string`);
  if (o.query.length) args.push(`params${o.queryRequired ? "" : "?"}: ${pascal(o.id)}Params`);
  if (o.bodySchema) args.push(`body${o.bodyRequired ? "" : "?"}: ${tsType(o.bodySchema, "  ")}`);
  args.push("options?: RequestOptions");
  const pathExpr = "`" + o.path.replace(/\{([^}]+)\}/g, (_, n) => `\${encodeURIComponent(${camel(n)})}`) + "`";
  const scopes = o.op["x-nexional-scopes"];
  const summary = [o.op.summary, scopes ? `Scopes: \`${scopes.join("`, `")}\`.` : "",
    o.idem ? "Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro." : "",
    o.page ? "Devuelve la primera página; recorre todas con `for await (const item of ...)`." : "",
    `\`${o.method} ${o.path}\``].filter(Boolean).join("\n\n");
  const reqOpts = `{ query: ${o.query.length ? "params" : "undefined"}, body: ${o.bodySchema ? "body" : "undefined"}, idempotent: ${o.idem} }`;
  client += doc(summary, "  ");
  if (o.page) {
    client += `  ${o.id}(${args.join(", ")}): PagePromise<${o.resp}, ${o.page.item}> {
    return new PagePromise<${o.resp}, ${o.page.item}>(
      (q) => this.requester.request<${o.resp}>("${o.method}", ${pathExpr}, ${reqOpts.replace("query: params", "query: q")}, options),
      ${o.query.length ? "{ ...params }" : "{}"},
      { itemsKey: "${o.page.itemsKey}", nextKey: "${o.page.nextKey}", param: "${o.page.param}" },
    );
  }\n\n`;
  } else {
    client += `  ${o.id}(${args.join(", ")}): Promise<${o.resp}> {
    return this.requester.request<${o.resp}>("${o.method}", ${pathExpr}, ${reqOpts}, options);
  }\n\n`;
  }
}
client = client.trimEnd() + "\n}\n";

// ---- Webhooks ----
let hooks = "";
const events = [];
for (const [name, item] of Object.entries(spec.webhooks || {})) {
  const op = item.post;
  const body = op.requestBody.content["application/json"].schema;
  const tn = pascal(name) + "Event";
  events.push({ name, tn });
  hooks += `${doc(op.summary + (op.description ? "\n\n" + op.description : ""))}export interface ${tn} ${objectLiteral(body)}\n\n`;
}
hooks = HEADER + "/* eslint-disable */\n" + (hooks.includes("T.") ? `import type * as T from "./types.js";\n` : "") + "\n" + hooks;
hooks += `/** Cualquier evento que Nexional puede enviar a tu destino. Distingue por \`type\`. */\nexport type WebhookEvent =\n${events.map((e) => `  | ${e.tn}`).join("\n")};\n\n`;
hooks += `/** Tipos de evento conocidos por esta versión del SDK. */\nexport const WEBHOOK_EVENT_TYPES = [\n${events.map((e) => `  ${JSON.stringify(e.name)},`).join("\n")}\n] as const;\n\nexport type WebhookEventType = (typeof WEBHOOK_EVENT_TYPES)[number];\n`;

writeFileSync(join(outDir, "types.ts"), types.trimEnd() + "\n");
writeFileSync(join(outDir, "client.ts"), client);
writeFileSync(join(outDir, "webhooks.ts"), hooks);
writeFileSync(join(outDir, "meta.ts"), HEADER + `export const API_VERSION = ${JSON.stringify(spec.info.version)};\nexport const DEFAULT_BASE_URL = ${JSON.stringify(spec.servers[0].url)};\n`);
console.log(`Generadas ${ops.length} operaciones, ${Object.keys(schemas).length} modelos y ${events.length} eventos.`);
