# Changelog

## 0.3.1

- Clearer descriptions for the contact and booking filters and other operations in the generated client. No API changes.

## 0.3.0

- Read module statistics for a date range with the optional `date_from` and `date_to` parameters.

## 0.2.0

- List supplier invoices and leads linked to a contact, and update lead status.
- Open, comment on, and update the status of incidents, and add text to the knowledge base.
- Add webhook types for quote readiness, CRM opportunity changes, and workflow run outcomes.

## 0.1.0

- First release: all 51 operations of REST API v1, with types generated from the OpenAPI spec.
- Retries that honour `Retry-After`, automatic `Idempotency-Key` on creates, and pagination with `for await`.
- Typed errors per HTTP status with `code`, `fields` and `requestId`.
- `verifyWebhook` (HMAC-SHA256 via Web Crypto) and types for the 14 webhook events.
