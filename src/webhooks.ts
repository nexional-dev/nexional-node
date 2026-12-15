import { WebhookVerificationError } from "./errors.js";
import type { WebhookEvent } from "./generated/webhooks.js";

export interface VerifyOptions {
  /** Diferencia máxima, en segundos, entre `t` y la hora actual. Por defecto 300 (5 minutos). */
  tolerance?: number;
  /** Hora actual en segundos Unix (para pruebas). */
  now?: number;
}

type Payload = string | Uint8Array | ArrayBuffer;
type HeaderSource = Headers | Record<string, string | string[] | undefined> | string | null | undefined;

const encoder = new TextEncoder();

/**
 * Comprueba la firma `Nexional-Signature` de un webhook y devuelve el evento ya parseado.
 *
 * Usa el cuerpo **crudo**, tal como llegó (sin parsear y volver a serializar).
 *
 * ```ts
 * app.post("/webhooks/nexional", express.raw({ type: "application/json" }), async (req, res) => {
 *   const event = await verifyWebhook(req.body, req.headers, process.env.NEXIONAL_WEBHOOK_SECRET!);
 *   if (event.type === "reservation.created") { ... }
 *   res.sendStatus(204);
 * });
 * ```
 *
 * @param signature Cabeceras de la petición o el valor de `Nexional-Signature`.
 * @throws {WebhookVerificationError} si falta la firma, no coincide o `t` está fuera de la tolerancia.
 */
export async function verifyWebhook(
  payload: Payload,
  signature: HeaderSource,
  secret: string,
  options: VerifyOptions = {},
): Promise<WebhookEvent> {
  const body = toBytes(payload);
  const header = readSignatureHeader(signature);
  if (!header) throw new WebhookVerificationError("Falta la cabecera Nexional-Signature.");
  if (!secret) throw new WebhookVerificationError("Falta el secreto del destino.");

  const { timestamp, signatures } = parseSignature(header);
  const tolerance = options.tolerance ?? 300;
  const now = options.now ?? Math.floor(Date.now() / 1000);
  if (tolerance > 0 && Math.abs(now - timestamp) > tolerance) {
    throw new WebhookVerificationError("El evento está fuera de la ventana de tolerancia (posible repetición).");
  }

  const expected = await sign(secret, timestamp, body);
  if (!signatures.some((candidate) => timingSafeEqual(candidate, expected))) {
    throw new WebhookVerificationError("La firma no coincide. Revisa el secreto y usa el cuerpo sin modificar.");
  }

  try {
    return JSON.parse(new TextDecoder().decode(body)) as WebhookEvent;
  } catch (err) {
    throw new WebhookVerificationError("El cuerpo no es JSON válido.", { cause: err });
  }
}

/** Calcula `v1` = HMAC-SHA256(secreto, "<t>.<cuerpo>") en hexadecimal. Útil para probar tu receptor. */
export async function sign(secret: string, timestamp: number, payload: Payload): Promise<string> {
  const subtle = globalThis.crypto?.subtle;
  if (!subtle) throw new WebhookVerificationError("Este entorno no tiene Web Crypto (crypto.subtle).");
  const key = await subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const prefix = encoder.encode(`${timestamp}.`);
  const body = toBytes(payload);
  const message = new Uint8Array(prefix.length + body.length);
  message.set(prefix, 0);
  message.set(body, prefix.length);
  const mac = new Uint8Array(await subtle.sign("HMAC", key, message));
  return Array.from(mac, (b) => b.toString(16).padStart(2, "0")).join("");
}

/** Construye un valor de `Nexional-Signature` (para pruebas de tu receptor). */
export async function signatureHeader(secret: string, payload: Payload, timestamp = Math.floor(Date.now() / 1000)): Promise<string> {
  return `t=${timestamp},v1=${await sign(secret, timestamp, payload)}`;
}

function parseSignature(header: string): { timestamp: number; signatures: string[] } {
  let timestamp: number | undefined;
  const signatures: string[] = [];
  for (const part of header.split(",")) {
    const [key, ...rest] = part.trim().split("=");
    const value = rest.join("=");
    if (key === "t" && /^\d+$/.test(value)) timestamp = Number(value);
    else if (key === "v1" && value) signatures.push(value.toLowerCase());
  }
  if (timestamp === undefined || signatures.length === 0) {
    throw new WebhookVerificationError("Cabecera Nexional-Signature mal formada; se esperaba t=<unix>,v1=<hex>.");
  }
  return { timestamp, signatures };
}

function readSignatureHeader(source: HeaderSource): string | null {
  if (!source) return null;
  if (typeof source === "string") return source;
  if (typeof (source as Headers).get === "function") return (source as Headers).get("nexional-signature");
  for (const [key, value] of Object.entries(source)) {
    if (key.toLowerCase() === "nexional-signature") return Array.isArray(value) ? value[0] ?? null : value ?? null;
  }
  return null;
}

function toBytes(payload: Payload): Uint8Array {
  if (typeof payload === "string") return encoder.encode(payload);
  if (payload instanceof Uint8Array) return payload;
  return new Uint8Array(payload);
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}
