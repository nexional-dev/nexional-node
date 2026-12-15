import type { ErrorDetail } from "./generated/types.js";

export type { ErrorDetail };
export type ValidationIssue = NonNullable<ErrorDetail["errors"]>[number];

/** Clase base de todos los errores del SDK. */
export class NexionalError extends Error {
  constructor(message: string, options?: { cause?: unknown }) {
    super(message, options);
    this.name = new.target.name;
  }
}

/** La API respondió con un estado de error (4xx o 5xx). */
export class APIError extends NexionalError {
  /** Código HTTP. */
  readonly status: number;
  /** Código estable del error, p. ej. `contact.not_found`. Compara este, no `message`. */
  readonly code: string;
  /** authentication | permission | not_found | conflict | validation | limit | unavailable | internal */
  readonly category: string;
  /** Si reintentar la misma petición puede funcionar. */
  readonly retryable: boolean;
  /** Datos del error; en 422, el mensaje de cada campo inválido. */
  readonly fields: Record<string, unknown> | null;
  /** Detalle por campo en los 422 de validación. */
  readonly errors: ValidationIssue[];
  /** Identificador de la petición. Inclúyelo si escribes a soporte. */
  readonly requestId: string | null;
  /** Segundos de `Retry-After`, si la respuesta lo trae. */
  readonly retryAfter: number | null;
  readonly headers: Headers;
  readonly detail: ErrorDetail | null;

  constructor(status: number, detail: ErrorDetail | null, headers: Headers, fallbackMessage?: string) {
    super(detail?.message ?? fallbackMessage ?? `Error HTTP ${status}`);
    this.status = status;
    this.detail = detail;
    this.headers = headers;
    this.code = detail?.code ?? `http.${status}`;
    this.category = detail?.category ?? (status >= 500 ? "internal" : "unknown");
    this.retryable = detail?.retryable ?? (status === 429 || status >= 500);
    this.fields = detail?.fields ?? null;
    this.errors = detail?.errors ?? [];
    this.requestId = detail?.request_id ?? headers.get("x-request-id");
    this.retryAfter = parseRetryAfter(headers.get("retry-after"));
  }

  static from(status: number, detail: ErrorDetail | null, headers: Headers, fallbackMessage?: string): APIError {
    const Cls =
      status === 400 ? BadRequestError
      : status === 401 ? AuthenticationError
      : status === 403 ? PermissionDeniedError
      : status === 404 ? NotFoundError
      : status === 409 ? ConflictError
      : status === 422 ? UnprocessableEntityError
      : status === 429 ? RateLimitError
      : status >= 500 ? InternalServerError
      : APIError;
    return new Cls(status, detail, headers, fallbackMessage);
  }
}

export class BadRequestError extends APIError {}
/** Falta la API key o no es válida (revocada, caducada o mal copiada). */
export class AuthenticationError extends APIError {}
/** La key no tiene el scope necesario, el plan no incluye la API o la empresa no está operativa. */
export class PermissionDeniedError extends APIError {}
export class NotFoundError extends APIError {}
/** El estado cambió entretanto (versión, idempotencia en curso...). */
export class ConflictError extends APIError {}
/** Entrada no válida. Mira `fields` y `errors`. */
export class UnprocessableEntityError extends APIError {}
/** Límite por minuto, cupo mensual o límite de las claves de prueba. Mira `retryAfter`. */
export class RateLimitError extends APIError {}
export class InternalServerError extends APIError {}

/** No se pudo hablar con la API (DNS, red, TLS...). */
export class APIConnectionError extends NexionalError {}
/** La petición superó `timeout`. */
export class APIConnectionTimeoutError extends APIConnectionError {}

/** La firma de un webhook no es válida o el evento es demasiado antiguo. */
export class WebhookVerificationError extends NexionalError {}

export function parseRetryAfter(value: string | null): number | null {
  if (!value) return null;
  const seconds = Number(value);
  if (Number.isFinite(seconds)) return Math.max(0, seconds);
  const date = Date.parse(value);
  return Number.isNaN(date) ? null : Math.max(0, (date - Date.now()) / 1000);
}
