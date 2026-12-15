# Nexional TypeScript SDK

[![npm](https://img.shields.io/npm/v/@nexional/sdk)](https://www.npmjs.com/package/@nexional/sdk)
[![CI](https://github.com/nexional-dev/nexional-node/actions/workflows/ci.yml/badge.svg)](https://github.com/nexional-dev/nexional-node/actions/workflows/ci.yml)

The official TypeScript and JavaScript SDK for the [Nexional REST API](https://api.nexional.com/v1/openapi.json):
contacts, inbox (WhatsApp, Instagram, Messenger, Telegram, email, webchat), bookings, CRM, quotes,
marketing, workflows and signed webhooks. It comes with full types, automatic retries, pagination and
idempotency. Works on Node 20+, Bun, Deno and edge runtimes with `fetch`.

```bash
npm install @nexional/sdk
```

## Getting started

Create an API key in the Dashboard under **Empresa → Desarrolladores** (Business → Developers). An
`nxk_test_...` key works against a demo business, so no real data is touched.

```ts
import Nexional from "@nexional/sdk";

const nexional = new Nexional(); // reads NEXIONAL_API_KEY

const contact = await nexional.createContact({ name: "Ana Pérez", email: "ana@example.com", tags: ["web"] });

const { data: conversations } = await nexional.listConversations({ contact_id: contact.id, limit: 1 });
if (conversations[0]) {
  await nexional.sendMessage(conversations[0].id, { text: "Hi Ana! Your appointment for tomorrow is confirmed." });
}
```

Every method is named after its `operationId` in the [OpenAPI spec](https://api.nexional.com/v1/openapi.json)
(`listContacts`, `createReservation`, `schedulePost`...). Path parameters come first, then the filters
or the body, then the request options.

> The API's human-readable texts (error `message`, field descriptions) are in Spanish. Compare the
> stable `code` values, never the messages.

## Pagination

`await` gives you one page. `for await` walks through every item and fetches the next pages as needed.

```ts
const page = await nexional.listContacts({ limit: 50 });
console.log(page.data.length, page.next_cursor);

for await (const contact of nexional.listContacts({ tag: "vip" })) {
  console.log(contact.name);
}
```

## Errors

Every error response throws a subclass of `APIError` that carries the API's stable code:

```ts
import { APIError, RateLimitError, UnprocessableEntityError } from "@nexional/sdk";

try {
  await nexional.createReservation({ service_id, contact_id, start_at: "2026-12-20T10:00:00+01:00" });
} catch (err) {
  if (err instanceof UnprocessableEntityError) console.log(err.fields);
  else if (err instanceof RateLimitError) console.log(`Retry in ${err.retryAfter} s`);
  else if (err instanceof APIError) console.log(err.status, err.code, err.requestId);
  else throw err;
}
```

| Class | HTTP |
|---|---|
| `AuthenticationError` | 401: the key is missing or invalid |
| `PermissionDeniedError` | 403: a scope is missing, the plan doesn't include it or the business isn't active |
| `NotFoundError` | 404 |
| `ConflictError` | 409: the resource changed in the meantime |
| `UnprocessableEntityError` | 422: invalid input (`fields`, `errors`) |
| `RateLimitError` | 429: per-minute limit, monthly quota or test-key limit (`retryAfter`) |
| `InternalServerError` | 5xx |
| `APIConnectionError` / `APIConnectionTimeoutError` | network or timeout |

## Retries and idempotency

- The SDK retries twice, with exponential backoff and honouring `Retry-After`, in these cases:
  - a 429 or a 503;
  - a network error or a 5xx on a safe request: a read, or a create sent with an `Idempotency-Key`.
- If `Retry-After` is longer than 60 s (for example, when the monthly quota is used up), it doesn't wait:
  it throws the error.
- Creates (`createContact`, `sendMessage`, `createReservation`...) send a generated `Idempotency-Key` and
  keep it across retries, so a retry never creates a duplicate. To also deduplicate across processes,
  pass your own key:

```ts
await nexional.sendMessage(conversationId, { text: "Hi" }, { idempotencyKey: `order-${orderId}` });
```

Client options: `apiKey`, `baseURL` (or `NEXIONAL_BASE_URL`), `timeout` (ms, 60,000 by default),
`maxRetries`, `fetch` and `defaultHeaders`. Each method also accepts `timeout`, `maxRetries`, `headers`
and `signal`.

## Webhooks

Verify the `Nexional-Signature` header using the **raw** body and the endpoint's secret:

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

Delivery is at least once: deduplicate on `event.id` (the `Nexional-Event-Id` header).

## Versioning

The SDK follows SemVer and is generated from the public OpenAPI spec (`openapi/openapi-v1.json`). Method
names only change in a major version.

## Development

```bash
npm install
npm run sync-spec   # fetch the published OpenAPI and regenerate src/generated
npm run check       # generate, typecheck, test, build and load the package
```

Don't edit `src/generated/` by hand. The handwritten core lives in `src/core.ts` (HTTP and retries),
`src/pagination.ts`, `src/errors.ts` and `src/webhooks.ts`. When the API's spec changes, a pull request
with the regenerated code opens here automatically.

## License

MIT
