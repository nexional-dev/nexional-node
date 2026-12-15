import { describe, expect, it } from "vitest";
import Nexional, {
  APIConnectionError,
  AuthenticationError,
  ConflictError,
  NexionalError,
  RateLimitError,
  UnprocessableEntityError,
  WebhookVerificationError,
  signatureHeader,
  verifyWebhook,
} from "../src/index.js";

interface Call {
  url: URL;
  method: string;
  headers: Headers;
  body: unknown;
}

function mockFetch(responses: Array<Response | Error | ((call: Call) => Response)>) {
  const calls: Call[] = [];
  const fetch = async (input: string | URL | Request, init?: RequestInit) => {
    const call: Call = {
      url: new URL(String(input)),
      method: init?.method ?? "GET",
      headers: new Headers(init?.headers),
      body: init?.body ? JSON.parse(String(init.body)) : undefined,
    };
    calls.push(call);
    const next = responses.shift();
    if (!next) throw new Error("Sin más respuestas simuladas");
    if (next instanceof Error) throw next;
    return typeof next === "function" ? next(call) : next;
  };
  return { fetch: fetch as typeof globalThis.fetch, calls };
}

const json = (status: number, body: unknown, headers: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json", ...headers } });

const apiError = (status: number, code: string, extra: Record<string, unknown> = {}, headers: Record<string, string> = {}) =>
  json(status, { detail: { code, category: "x", message: `msg ${code}`, request_id: "req_1", ...extra } }, headers);

const client = (fetch: typeof globalThis.fetch, opts = {}) =>
  new Nexional({ apiKey: "nxk_test_abc_def", baseURL: "https://api.test/v1", fetch, ...opts });

describe("configuración", () => {
  it("exige una API key", () => {
    const prev = process.env.NEXIONAL_API_KEY;
    delete process.env.NEXIONAL_API_KEY;
    expect(() => new Nexional()).toThrow(NexionalError);
    process.env.NEXIONAL_API_KEY = prev;
  });

  it("lee NEXIONAL_API_KEY y usa el dominio público por defecto", () => {
    process.env.NEXIONAL_API_KEY = "nxk_live_x_y";
    const n = new Nexional({ fetch: (async () => json(200, {})) as typeof fetch });
    expect(n.baseURL).toBe("https://api.nexional.com/v1");
    expect(n.isTestMode).toBe(false);
    delete process.env.NEXIONAL_API_KEY;
  });
});

describe("peticiones", () => {
  it("envía auth, query y body; omite parámetros vacíos", async () => {
    const m = mockFetch([json(200, { data: [], next_cursor: null }), json(201, { id: "c1" })]);
    const n = client(m.fetch);
    expect(n.isTestMode).toBe(true);
    await n.listContacts({ limit: 10, search: "ana", tag: null, status: undefined });
    await n.createContact({ name: "Ana", email: null });

    expect(m.calls[0].url.pathname).toBe("/v1/contacts");
    expect([...m.calls[0].url.searchParams]).toEqual([["limit", "10"], ["search", "ana"]]);
    expect(m.calls[0].headers.get("authorization")).toBe("Bearer nxk_test_abc_def");
    expect(m.calls[0].headers.get("idempotency-key")).toBeNull();

    expect(m.calls[1].method).toBe("POST");
    expect(m.calls[1].body).toEqual({ name: "Ana", email: null });
    expect(m.calls[1].headers.get("content-type")).toBe("application/json");
    expect(m.calls[1].headers.get("idempotency-key")).toMatch(/^[0-9a-f-]{36}$/);
  });

  it("codifica los parámetros de ruta", async () => {
    const m = mockFetch([json(200, { id: "a/b" })]);
    await client(m.fetch).getContact("a/b");
    expect(m.calls[0].url.pathname).toBe("/v1/contacts/a%2Fb");
  });

  it("respeta la Idempotency-Key propia y la mantiene en los reintentos", async () => {
    const m = mockFetch([apiError(503, "developers.api_unavailable"), json(201, { id: "m1" })]);
    await client(m.fetch).sendMessage("conv1", { text: "hola" }, { idempotencyKey: "mi-clave" });
    expect(m.calls.map((c) => c.headers.get("idempotency-key"))).toEqual(["mi-clave", "mi-clave"]);
    expect(m.calls[1].headers.get("x-nexional-retry-count")).toBe("1");
  });
});

describe("errores y reintentos", () => {
  it("convierte el sobre de error en una clase tipada", async () => {
    const m = mockFetch([apiError(401, "developers.invalid_api_key", { retryable: false })]);
    const err = await client(m.fetch).getContact("x").catch((e) => e);
    expect(err).toBeInstanceOf(AuthenticationError);
    expect(err.code).toBe("developers.invalid_api_key");
    expect(err.status).toBe(401);
    expect(err.requestId).toBe("req_1");
    expect(m.calls).toHaveLength(1);
  });

  it("expone los campos de validación", async () => {
    const m = mockFetch([apiError(422, "validation.invalid_input", { fields: { email: "No es válido" } })]);
    const err = await client(m.fetch).createContact({ email: "x" }).catch((e) => e);
    expect(err).toBeInstanceOf(UnprocessableEntityError);
    expect(err.fields).toEqual({ email: "No es válido" });
  });

  it("reintenta un 429 respetando Retry-After", async () => {
    const m = mockFetch([apiError(429, "developers.rate_limited", {}, { "retry-after": "0" }), json(200, { id: "c" })]);
    await expect(client(m.fetch).getContact("c")).resolves.toEqual({ id: "c" });
    expect(m.calls).toHaveLength(2);
  });

  it("no espera un Retry-After largo (cupo mensual agotado)", async () => {
    const m = mockFetch([apiError(429, "developers.quota_exceeded", {}, { "retry-after": "86400" })]);
    const err = await client(m.fetch).getContact("c").catch((e) => e);
    expect(err).toBeInstanceOf(RateLimitError);
    expect(err.retryAfter).toBe(86400);
    expect(m.calls).toHaveLength(1);
  });

  it("no repite un 500 en una escritura sin idempotencia", async () => {
    const m = mockFetch([apiError(500, "internal.error")]);
    await expect(client(m.fetch).cancelReservation("r1")).rejects.toMatchObject({ status: 500 });
    expect(m.calls).toHaveLength(1);
  });

  it("repite un 500 en lecturas y agota los reintentos", async () => {
    const m = mockFetch([apiError(500, "e"), apiError(500, "e"), json(200, { ok: 1 })]);
    await expect(client(m.fetch).getContact("c")).resolves.toEqual({ ok: 1 });
    const m2 = mockFetch([apiError(502, "e"), apiError(502, "e")]);
    await expect(client(m2.fetch, { maxRetries: 1 }).getContact("c")).rejects.toMatchObject({ status: 502 });
    expect(m2.calls).toHaveLength(2);
  }, 10_000);

  it("reintenta una idempotencia en curso", async () => {
    const m = mockFetch([apiError(409, "developers.idempotency_in_progress", {}, { "retry-after": "0" }), json(201, { id: "c" })]);
    await client(m.fetch).createContact({ name: "x" });
    expect(m.calls).toHaveLength(2);
    const m2 = mockFetch([apiError(409, "contact.conflict")]);
    await expect(client(m2.fetch).createContact({ name: "x" })).rejects.toBeInstanceOf(ConflictError);
    expect(m2.calls).toHaveLength(1);
  });

  it("envuelve los fallos de red", async () => {
    const m = mockFetch([new TypeError("fetch failed")]);
    await expect(client(m.fetch, { maxRetries: 0 }).getContact("c")).rejects.toBeInstanceOf(APIConnectionError);
  });
});

describe("paginación", () => {
  it("recorre todas las páginas por cursor", async () => {
    const m = mockFetch([
      json(200, { data: [{ id: "1" }, { id: "2" }], next_cursor: "abc" }),
      json(200, { data: [{ id: "3" }], next_cursor: null }),
    ]);
    const ids: string[] = [];
    for await (const c of client(m.fetch).listContacts({ tag: "vip" })) ids.push(c.id);
    expect(ids).toEqual(["1", "2", "3"]);
    expect(m.calls[1].url.searchParams.get("cursor")).toBe("abc");
    expect(m.calls[1].url.searchParams.get("tag")).toBe("vip");
  });

  it("recorre páginas por offset con `items`", async () => {
    const m = mockFetch([json(200, { items: [{ id: "a" }], next_offset: 1 }), json(200, { items: [{ id: "b" }], next_offset: null })]);
    const ids: string[] = [];
    for await (const i of client(m.fetch).listIncidents()) ids.push(String(i.id));
    expect(ids).toEqual(["a", "b"]);
    expect(m.calls[1].url.searchParams.get("offset")).toBe("1");
  });

  it("con await devuelve solo la primera página", async () => {
    const m = mockFetch([json(200, { data: [{ id: "1" }], next_cursor: "n" })]);
    const page = await client(m.fetch).listContacts();
    expect(page.next_cursor).toBe("n");
    expect(m.calls).toHaveLength(1);
  });
});

describe("webhooks", () => {
  const secret = "whsec_test";
  const body = JSON.stringify({ id: "e1", type: "contact.created", created_at: "2026-01-01T00:00:00Z", api_version: "v1", data: {} });

  it("acepta una firma válida y devuelve el evento", async () => {
    const header = await signatureHeader(secret, body, 1_700_000_000);
    const event = await verifyWebhook(body, { "Nexional-Signature": header }, secret, { now: 1_700_000_100 });
    expect(event.type).toBe("contact.created");
  });

  it("coincide con la firma del servidor (HMAC-SHA256 de \"<t>.<cuerpo>\")", async () => {
    // Vector calculado con app/platform/developers/webhooks.py:sign
    const header = await signatureHeader("s3cr3t", '{"a":1}', 1700000000);
    expect(header).toBe("t=1700000000,v1=8dbbbbf4523b10bbb793e74d854144c45acccc2d233667b1c06b805b6ded8a84");
  });

  it("rechaza firma incorrecta, cuerpo alterado y eventos antiguos", async () => {
    const header = await signatureHeader(secret, body, 1_700_000_000);
    await expect(verifyWebhook(body, header, "otro", { now: 1_700_000_000 })).rejects.toBeInstanceOf(WebhookVerificationError);
    await expect(verifyWebhook(body + " ", header, secret, { now: 1_700_000_000 })).rejects.toBeInstanceOf(WebhookVerificationError);
    await expect(verifyWebhook(body, header, secret, { now: 1_700_000_301 })).rejects.toThrow(/tolerancia/);
    await expect(verifyWebhook(body, null, secret)).rejects.toThrow(/Falta/);
    await expect(verifyWebhook(body, "v1=abc", secret)).rejects.toThrow(/mal formada/);
  });
});
