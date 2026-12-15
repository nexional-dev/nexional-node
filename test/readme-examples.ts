// Solo se comprueba con `tsc`: los ejemplos del README deben compilar.
import Nexional, { APIError, RateLimitError, UnprocessableEntityError, verifyWebhook, type WebhookEvent } from "../src/index.js";

export async function examples(nexional: Nexional, service_id: string, contact_id: string): Promise<void> {
  const contact = await nexional.createContact({ name: "Ana Pérez", email: "ana@example.com", tags: ["web"] });
  const { data: conversations } = await nexional.listConversations({ contact_id: contact.id, limit: 1 });
  if (conversations[0]) await nexional.sendMessage(conversations[0].id, { text: "Hola" }, { idempotencyKey: "k" });
  const page = await nexional.listContacts({ limit: 50 });
  console.log(page.data.length, page.next_cursor);
  for await (const c of nexional.listContacts({ tag: "vip" })) console.log(c.name);
  try {
    await nexional.createReservation({ service_id, contact_id, start_at: "2026-12-20T10:00:00+01:00" });
  } catch (err) {
    if (err instanceof UnprocessableEntityError) console.log(err.fields);
    else if (err instanceof RateLimitError) console.log(err.retryAfter);
    else if (err instanceof APIError) console.log(err.status, err.code, err.requestId);
  }
  const event: WebhookEvent = await verifyWebhook("{}", {}, "s");
  if (event.type === "reservation.created") console.log(event.data);
}
