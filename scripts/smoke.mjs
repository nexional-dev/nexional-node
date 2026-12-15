// Comprueba que el paquete compilado se carga en ESM y en CommonJS.
import { createRequire } from "node:module";
import assert from "node:assert/strict";

const esm = await import("../dist/index.js");
const cjs = createRequire(import.meta.url)("../dist/index.cjs");
for (const mod of [esm, cjs]) {
  const Nexional = mod.default ?? mod.Nexional;
  const client = new Nexional({ apiKey: "nxk_test_x_y", fetch: async () => new Response("{}") });
  assert.equal(typeof client.listContacts, "function");
  assert.equal(typeof mod.verifyWebhook, "function");
  assert.ok(mod.WEBHOOK_EVENT_TYPES.includes("reservation.created"));
}
console.log("smoke ok (ESM + CJS)");

const pkg = JSON.parse(await (await import("node:fs/promises")).readFile(new URL("../package.json", import.meta.url), "utf8"));
assert.equal(esm.VERSION, pkg.version, "src/version.ts debe coincidir con package.json");
