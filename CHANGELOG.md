# Changelog

## 0.1.0

- Primera versión: las 51 operaciones de la API REST v1, con tipos generados desde el OpenAPI.
- Reintentos con `Retry-After`, `Idempotency-Key` automática en las altas y paginación con `for await`.
- Errores tipados por código HTTP con `code`, `fields` y `requestId`.
- `verifyWebhook` (HMAC-SHA256 con Web Crypto) y tipos de los 14 eventos.
