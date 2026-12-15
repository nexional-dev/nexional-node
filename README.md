# Nexional SDK para TypeScript y JavaScript

[![npm](https://img.shields.io/npm/v/@nexional/sdk)](https://www.npmjs.com/package/@nexional/sdk)
[![CI](https://github.com/nexional-dev/nexional-node/actions/workflows/ci.yml/badge.svg)](https://github.com/nexional-dev/nexional-node/actions/workflows/ci.yml)

SDK oficial de la [API REST de Nexional](https://api.nexional.com/v1/openapi.json): contactos, Bandeja
(WhatsApp, Instagram, Messenger, Telegram, email, webchat), reservas, CRM, presupuestos, marketing,
flujos y webhooks firmados. Lleva tipos completos, reintentos, paginación e idempotencia automáticas.
Funciona en Node 20+, Bun, Deno y en entornos edge con `fetch`.

```bash
npm install @nexional/sdk
```

## Primeros pasos

Crea una API key en el Panel (**Empresa → Desarrolladores**). Con una clave `nxk_test_...` trabajas
contra una empresa de demo, sin tocar datos reales.

```ts
import Nexional from "@nexional/sdk";

const nexional = new Nexional(); // lee NEXIONAL_API_KEY

const contact = await nexional.createContact({ name: "Ana Pérez", email: "ana@example.com", tags: ["web"] });

const { data: conversations } = await nexional.listConversations({ contact_id: contact.id, limit: 1 });
if (conversations[0]) {
  await nexional.sendMessage(conversations[0].id, { text: "¡Hola, Ana! Te confirmamos la cita de mañana." });
}
```

Cada método se llama como el `operationId` del [OpenAPI](https://api.nexional.com/v1/openapi.json)
(`listContacts`, `createReservation`, `schedulePost`...). Los parámetros de ruta van primero; después,
los filtros o el cuerpo, y por último las opciones de la petición.

## Paginación

Con `await` obtienes una página; con `for await` recorres todos los elementos y el SDK pide las páginas
siguientes cuando hacen falta.

```ts
const page = await nexional.listContacts({ limit: 50 });
console.log(page.data.length, page.next_cursor);

for await (const contact of nexional.listContacts({ tag: "vip" })) {
  console.log(contact.name);
}
```

## Errores

Todas las respuestas de error lanzan una subclase de `APIError` con el código estable de la API:

```ts
import { APIError, RateLimitError, UnprocessableEntityError } from "@nexional/sdk";

try {
  await nexional.createReservation({ service_id, contact_id, start_at: "2026-12-20T10:00:00+01:00" });
} catch (err) {
  if (err instanceof UnprocessableEntityError) console.log(err.fields);
  else if (err instanceof RateLimitError) console.log(`Reintenta en ${err.retryAfter} s`);
  else if (err instanceof APIError) console.log(err.status, err.code, err.requestId);
  else throw err;
}
```

| Clase | HTTP |
|---|---|
| `AuthenticationError` | 401: falta la key o no es válida |
| `PermissionDeniedError` | 403: falta un scope, el plan no lo incluye o la empresa no está operativa |
| `NotFoundError` | 404 |
| `ConflictError` | 409: el recurso cambió entretanto |
| `UnprocessableEntityError` | 422: entrada no válida (`fields`, `errors`) |
| `RateLimitError` | 429: límite por minuto, cupo mensual o límite de pruebas (`retryAfter`) |
| `InternalServerError` | 5xx |
| `APIConnectionError` / `APIConnectionTimeoutError` | red o tiempo de espera |

## Reintentos e idempotencia

- El SDK reintenta 2 veces, con espera exponencial y respetando `Retry-After`, en estos casos:
  - un 429 o un 503;
  - un error de red o un 5xx en una petición segura: una lectura o una alta con `Idempotency-Key`.
- Si el `Retry-After` supera los 60 s (por ejemplo, con el cupo mensual agotado), no espera: lanza el error.
- Las altas (`createContact`, `sendMessage`, `createReservation`...) envían una `Idempotency-Key`
  generada y la mantienen en los reintentos, así que un reintento nunca duplica nada. Si quieres
  deduplicar también entre procesos, pasa tu propia clave:

```ts
await nexional.sendMessage(conversationId, { text: "Hola" }, { idempotencyKey: `pedido-${orderId}` });
```

Opciones del cliente: `apiKey`, `baseURL` (o `NEXIONAL_BASE_URL`), `timeout` (ms, por defecto 60 000),
`maxRetries`, `fetch` y `defaultHeaders`. Cada método acepta además `timeout`, `maxRetries`, `headers`
y `signal`.

## Webhooks

Verifica la firma `Nexional-Signature` con el cuerpo **crudo** y el secreto del destino:

```ts
import express from "express";
import { verifyWebhook, WebhookVerificationError } from "@nexional/sdk";

app.post("/webhooks/nexional", express.raw({ type: "application/json" }), async (req, res) => {
  let event;
  try {
    event = await verifyWebhook(req.body, req.headers, process.env.NEXIONAL_WEBHOOK_SECRET!);
  } catch (err) {
    if (err instanceof WebhookVerificationError) return res.sendStatus(400);
    throw err;
  }
  switch (event.type) {
    case "reservation.created":
      console.log(event.data);
      break;
    case "message.received":
      // ...
      break;
  }
  res.sendStatus(204);
});
```

La entrega es "al menos una vez": deduplica por `event.id` (cabecera `Nexional-Event-Id`).

## Versionado

El SDK sigue SemVer y se genera desde el OpenAPI público (`openapi/openapi-v1.json`). Ningún nombre de
método cambia sin una versión mayor.

## Desarrollo

```bash
npm install
npm run sync-spec   # trae el OpenAPI publicado y regenera src/generated
npm run check       # genera, comprueba tipos, prueba, compila y carga el paquete
```

No edites `src/generated/` a mano. El núcleo escrito a mano está en `src/core.ts` (HTTP y reintentos),
`src/pagination.ts`, `src/errors.ts` y `src/webhooks.ts`.

## Licencia

MIT
