import { Core, type Requester } from "./core.js";
import { NexionalError } from "./errors.js";
import { GeneratedClient } from "./generated/client.js";
import { DEFAULT_BASE_URL } from "./generated/meta.js";

export interface ClientOptions {
  /** API key (`nxk_live_...` o `nxk_test_...`) o token OAuth. Por defecto, `NEXIONAL_API_KEY`. */
  apiKey?: string;
  /** Por defecto, `NEXIONAL_BASE_URL` o `https://api.nexional.com/v1`. */
  baseURL?: string;
  /** Milisegundos por intento. Por defecto 60 000. */
  timeout?: number;
  /** Reintentos automáticos (429, 503, errores de red en peticiones seguras). Por defecto 2. */
  maxRetries?: number;
  /** `fetch` propio (proxies, pruebas). Por defecto, el global. */
  fetch?: typeof fetch;
  /** Cabeceras que se envían en todas las peticiones. */
  defaultHeaders?: Record<string, string>;
}

/**
 * Cliente de la API REST de Nexional.
 *
 * ```ts
 * import Nexional from "@nexional/sdk";
 *
 * const nexional = new Nexional(); // lee NEXIONAL_API_KEY
 * const { data } = await nexional.listContacts({ limit: 10 });
 * ```
 */
export class Nexional extends GeneratedClient {
  protected readonly requester: Requester;
  readonly baseURL: string;
  /** `true` con una clave `nxk_test_`: trabajas contra la empresa de demo, sin tocar datos reales. */
  readonly isTestMode: boolean;

  constructor(options: ClientOptions = {}) {
    super();
    const apiKey = options.apiKey ?? env("NEXIONAL_API_KEY");
    if (!apiKey) {
      throw new NexionalError(
        "Falta la API key. Pásala como `new Nexional({ apiKey })` o define NEXIONAL_API_KEY. Créala en el Panel → Desarrolladores.",
      );
    }
    const fetchImpl = options.fetch ?? globalThis.fetch;
    if (!fetchImpl) throw new NexionalError("No hay `fetch` disponible. Usa Node 20+ o pasa `fetch` en las opciones.");
    this.baseURL = options.baseURL ?? env("NEXIONAL_BASE_URL") ?? DEFAULT_BASE_URL;
    this.isTestMode = apiKey.startsWith("nxk_test_");
    this.requester = new Core({
      apiKey,
      baseURL: this.baseURL,
      timeout: options.timeout ?? 60_000,
      maxRetries: options.maxRetries ?? 2,
      fetch: fetchImpl.bind(globalThis),
      defaultHeaders: options.defaultHeaders ?? {},
    });
  }
}

function env(name: string): string | undefined {
  const value = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.[name];
  return value?.trim() || undefined;
}

export default Nexional;
export type { RequestOptions } from "./core.js";
export * from "./errors.js";
export { PagePromise } from "./pagination.js";
export { verifyWebhook, sign as signWebhookPayload, signatureHeader, type VerifyOptions } from "./webhooks.js";
export * from "./generated/webhooks.js";
export type * from "./generated/types.js";
export type * from "./generated/client.js";
export { API_VERSION, DEFAULT_BASE_URL } from "./generated/meta.js";
export { VERSION } from "./version.js";
