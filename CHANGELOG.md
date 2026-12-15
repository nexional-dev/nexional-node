# Changelog

## 0.1.0

- First release: all 51 operations of REST API v1, with types generated from the OpenAPI spec.
- Retries that honour `Retry-After`, automatic `Idempotency-Key` on creates, and pagination with `for await`.
- Typed errors per HTTP status with `code`, `fields` and `requestId`.
- `verifyWebhook` (HMAC-SHA256 via Web Crypto) and types for the 14 webhook events.
