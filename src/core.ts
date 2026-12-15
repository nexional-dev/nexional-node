import {
  APIConnectionError,
  APIConnectionTimeoutError,
  APIError,
  NexionalError,
} from "./errors.js";
import type { ErrorDetail } from "./generated/types.js";
import { VERSION } from "./version.js";

export type HTTPMethod = "GET" | "POST" | "PATCH" | "PUT" | "DELETE";

/** Opciones por petición. */
export interface RequestOptions {
  /**
   * `Idempotency-Key` propia. En las altas que la admiten, el SDK genera una si no la das y la
   * mantiene en los reintentos. Pasa la tuya para deduplicar también entre procesos.
   */
  idempotencyKey?: string;
  /** Milisegundos antes de abortar cada intento. */
  timeout?: number;
  /** Reintentos automáticos para esta petición. */
  maxRetries?: number;
  /** Cabeceras extra. */
  headers?: Record<string, string>;
  signal?: AbortSignal;
}

export interface RequestSpec {
  query?: object | undefined;
  body?: unknown;
  /** La operación admite `Idempotency-Key`. */
  idempotent: boolean;
}

export interface Requester {
  request<T>(method: HTTPMethod, path: string, spec: RequestSpec, options?: RequestOptions): Promise<T>;
}

export interface CoreConfig {
  apiKey: string;
  baseURL: string;
  timeout: number;
  maxRetries: number;
  fetch: typeof fetch;
  defaultHeaders: Record<string, string>;
}

/** No esperamos más de esto por un `Retry-After`: más allá (cupo mensual, límite diario) se devuelve el error. */
const MAX_RETRY_AFTER_SECONDS = 60;
const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

export class Core implements Requester {
  constructor(private readonly config: CoreConfig) {}

  async request<T>(method: HTTPMethod, path: string, spec: RequestSpec, options: RequestOptions = {}): Promise<T> {
    const url = this.buildURL(path, spec.query);
    const idempotencyKey = spec.idempotent ? options.idempotencyKey ?? randomKey() : options.idempotencyKey;
    // Repetir es seguro si la operación es de lectura o lleva Idempotency-Key.
    const safe = SAFE_METHODS.has(method) || idempotencyKey !== undefined;
    const maxRetries = options.maxRetries ?? this.config.maxRetries;
    const headers: Record<string, string> = {
      Accept: "application/json",
      Authorization: `Bearer ${this.config.apiKey}`,
      "User-Agent": `nexional-node/${VERSION}`,
      "X-Nexional-Client": `nexional-node/${VERSION}`,
      ...this.config.defaultHeaders,
      ...options.headers,
    };
    if (idempotencyKey !== undefined) headers["Idempotency-Key"] = idempotencyKey;
    const body = spec.body === undefined ? undefined : JSON.stringify(spec.body);
    if (body !== undefined) headers["Content-Type"] = "application/json";

    for (let attempt = 0; ; attempt++) {
      if (attempt > 0) headers["X-Nexional-Retry-Count"] = String(attempt);
      let response: Response;
      try {
        response = await this.send(url, { method, headers, body }, options);
      } catch (err) {
        if (options.signal?.aborted) throw err;
        if (attempt < maxRetries && safe) {
          await sleep(backoff(attempt));
          continue;
        }
        throw err;
      }

      if (response.ok) {
        if (response.status === 204) return undefined as T;
        const text = await response.text();
        return (text ? JSON.parse(text) : undefined) as T;
      }

      const error = await toAPIError(response);
      const delay = attempt < maxRetries ? retryDelay(error, safe, attempt) : null;
      if (delay === null) throw error;
      await sleep(delay);
    }
  }

  private async send(url: string, init: RequestInit, options: RequestOptions): Promise<Response> {
    const timeout = options.timeout ?? this.config.timeout;
    const controller = new AbortController();
    const onAbort = () => controller.abort(options.signal?.reason);
    options.signal?.addEventListener("abort", onAbort, { once: true });
    const timer = setTimeout(() => controller.abort(new APIConnectionTimeoutError(`La petición superó ${timeout} ms.`)), timeout);
    try {
      return await this.config.fetch(url, { ...init, signal: controller.signal });
    } catch (err) {
      if (options.signal?.aborted) throw err;
      if (controller.signal.reason instanceof APIConnectionTimeoutError) throw controller.signal.reason;
      throw new APIConnectionError(`No se pudo conectar con la API de Nexional: ${errorMessage(err)}`, { cause: err });
    } finally {
      clearTimeout(timer);
      options.signal?.removeEventListener("abort", onAbort);
    }
  }

  private buildURL(path: string, query: object | undefined): string {
    const url = new URL(this.config.baseURL.replace(/\/+$/, "") + path);
    for (const [key, value] of Object.entries(query ?? {})) {
      if (value === undefined || value === null) continue;
      for (const v of Array.isArray(value) ? value : [value]) url.searchParams.append(key, serialize(v));
    }
    return url.toString();
  }
}

/** Devuelve los ms a esperar antes de reintentar, o `null` si no se debe reintentar. */
function retryDelay(error: APIError, safe: boolean, attempt: number): number | null {
  if (error.detail?.retryable === false) return null;
  const wait = error.retryAfter;
  if (wait !== null && wait > MAX_RETRY_AFTER_SECONDS) return null;
  const retriable =
    error.status === 429 || // límite: la petición no se ejecutó
    error.status === 503 || // API desactivada o dependencia caída: no se escribió nada
    (error.status === 409 && error.code === "developers.idempotency_in_progress") ||
    (safe && (error.status === 408 || error.status >= 500));
  if (!retriable) return null;
  return wait !== null ? wait * 1000 : backoff(attempt);
}

async function toAPIError(response: Response): Promise<APIError> {
  let detail: ErrorDetail | null = null;
  let fallback: string | undefined;
  const text = await response.text().catch(() => "");
  try {
    const parsed = JSON.parse(text) as { detail?: unknown };
    if (parsed && typeof parsed.detail === "object" && parsed.detail !== null) detail = parsed.detail as ErrorDetail;
    else if (typeof parsed?.detail === "string") fallback = parsed.detail;
  } catch {
    fallback = text ? text.slice(0, 500) : undefined;
  }
  return APIError.from(response.status, detail, response.headers, fallback);
}

function serialize(value: unknown): string {
  if (value instanceof Date) return value.toISOString();
  return String(value);
}

function backoff(attempt: number): number {
  const base = Math.min(500 * 2 ** attempt, 8000);
  return base * (0.75 + Math.random() * 0.25);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function randomKey(): string {
  const c = globalThis.crypto;
  if (!c?.randomUUID) throw new NexionalError("Este entorno no tiene crypto.randomUUID; pasa options.idempotencyKey.");
  return c.randomUUID();
}

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}
