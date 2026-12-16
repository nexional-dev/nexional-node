// Generado por scripts/generate.mjs desde openapi/openapi-v1.json. No editar a mano.
/* eslint-disable */

/**
 * Contacto creado
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface ContactCreatedEvent {
  id: string;
  type: "contact.created";
  created_at: string;
  api_version: "v1";
  data: {
    contact?: {
      name?: string | null;
      email?: string | null;
      phone?: string | null;
      id?: string;
      tags?: string[] | null;
    };
  };
}

/**
 * Contacto actualizado
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface ContactUpdatedEvent {
  id: string;
  type: "contact.updated";
  created_at: string;
  api_version: "v1";
  data: {
    contact?: {
      name?: string | null;
      email?: string | null;
      phone?: string | null;
      id?: string;
      tags?: string[] | null;
    };
  };
}

/**
 * Mensaje recibido en la Bandeja
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface MessageReceivedEvent {
  id: string;
  type: "message.received";
  created_at: string;
  api_version: "v1";
  data: {
    contact?: {
      id?: string | null;
      name?: string | null;
      email?: string | null;
      phone?: string | null;
      external_ref?: string | null;
    };
    channel?: {
      id?: string | null;
      type?: string | null;
    };
    conversation?: {
      id?: string | null;
    };
    message?: {
      id?: string | null;
      /**
       * Primeros 280 caracteres del mensaje.
       */
      text_preview?: string | null;
    };
  };
}

/**
 * Reserva creada
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface ReservationCreatedEvent {
  id: string;
  type: "reservation.created";
  created_at: string;
  api_version: "v1";
  data: {
    reservation?: {
      status?: string | null;
      previous_status?: string | null;
      service_name?: string | null;
      location?: string | null;
      source?: string | null;
      customer_name?: string | null;
      customer_email?: string | null;
      customer_phone?: string | null;
      customer_notes?: string | null;
      id?: string;
      service_id?: string | null;
      start_at?: string | null;
      end_at?: string | null;
      party_size?: number | null;
      contact_id?: string | null;
      conversation_id?: string | null;
    };
  };
}

/**
 * Reserva modificada
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface ReservationUpdatedEvent {
  id: string;
  type: "reservation.updated";
  created_at: string;
  api_version: "v1";
  data: {
    reservation?: {
      status?: string | null;
      previous_status?: string | null;
      service_name?: string | null;
      location?: string | null;
      source?: string | null;
      customer_name?: string | null;
      customer_email?: string | null;
      customer_phone?: string | null;
      customer_notes?: string | null;
      id?: string;
      service_id?: string | null;
      start_at?: string | null;
      end_at?: string | null;
      party_size?: number | null;
      contact_id?: string | null;
      conversation_id?: string | null;
    };
  };
}

/**
 * Reserva confirmada
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface ReservationConfirmedEvent {
  id: string;
  type: "reservation.confirmed";
  created_at: string;
  api_version: "v1";
  data: {
    reservation?: {
      status?: string | null;
      previous_status?: string | null;
      service_name?: string | null;
      location?: string | null;
      source?: string | null;
      customer_name?: string | null;
      customer_email?: string | null;
      customer_phone?: string | null;
      customer_notes?: string | null;
      id?: string;
      service_id?: string | null;
      start_at?: string | null;
      end_at?: string | null;
      party_size?: number | null;
      contact_id?: string | null;
      conversation_id?: string | null;
    };
  };
}

/**
 * Reserva cancelada
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface ReservationCancelledEvent {
  id: string;
  type: "reservation.cancelled";
  created_at: string;
  api_version: "v1";
  data: {
    reservation?: {
      status?: string | null;
      previous_status?: string | null;
      service_name?: string | null;
      location?: string | null;
      source?: string | null;
      customer_name?: string | null;
      customer_email?: string | null;
      customer_phone?: string | null;
      customer_notes?: string | null;
      id?: string;
      service_id?: string | null;
      start_at?: string | null;
      end_at?: string | null;
      party_size?: number | null;
      contact_id?: string | null;
      conversation_id?: string | null;
    };
  };
}

/**
 * Cliente no presentado
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface ReservationNoShowEvent {
  id: string;
  type: "reservation.no_show";
  created_at: string;
  api_version: "v1";
  data: {
    reservation?: {
      status?: string | null;
      previous_status?: string | null;
      service_name?: string | null;
      location?: string | null;
      source?: string | null;
      customer_name?: string | null;
      customer_email?: string | null;
      customer_phone?: string | null;
      customer_notes?: string | null;
      id?: string;
      service_id?: string | null;
      start_at?: string | null;
      end_at?: string | null;
      party_size?: number | null;
      contact_id?: string | null;
      conversation_id?: string | null;
    };
  };
}

/**
 * Incidencia creada
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface IncidentCreatedEvent {
  id: string;
  type: "incident.created";
  created_at: string;
  api_version: "v1";
  data: {
    incident?: {
      title?: string | null;
      description?: string | null;
      priority?: string | null;
      status?: string | null;
      id?: string;
    };
  };
}

/**
 * Incidencia cerrada
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface IncidentClosedEvent {
  id: string;
  type: "incident.closed";
  created_at: string;
  api_version: "v1";
  data: {
    incident?: {
      title?: string | null;
      description?: string | null;
      priority?: string | null;
      status?: string | null;
      id?: string;
    };
  };
}

/**
 * Lead cualificado
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface LeadQualifiedEvent {
  id: string;
  type: "lead.qualified";
  created_at: string;
  api_version: "v1";
  data: {
    lead?: {
      id?: string;
    };
  };
}

/**
 * Publicación publicada en una red
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface MarketingPostPublishedEvent {
  id: string;
  type: "marketing.post.published";
  created_at: string;
  api_version: "v1";
  data: {
    post?: {
      title?: string | null;
      status?: string | null;
      id?: string;
    };
    target?: {
      network?: string | null;
      status?: string | null;
      external_url?: string | null;
      error?: string | null;
      published_at?: string | null;
    };
  };
}

/**
 * Publicación fallida en una red
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface MarketingPostFailedEvent {
  id: string;
  type: "marketing.post.failed";
  created_at: string;
  api_version: "v1";
  data: {
    post?: {
      title?: string | null;
      status?: string | null;
      id?: string;
    };
    target?: {
      network?: string | null;
      status?: string | null;
      external_url?: string | null;
      error?: string | null;
      published_at?: string | null;
    };
  };
}

/**
 * Presupuesto calculado
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface QuoteReadyEvent {
  id: string;
  type: "quote.ready";
  created_at: string;
  api_version: "v1";
  data: {
    quote?: {
      reference?: string | null;
      status?: string | null;
      template_title?: string | null;
      currency?: string | null;
      customer_name?: string | null;
      customer_email?: string | null;
      customer_phone?: string | null;
      id?: string;
      /**
       * Importe decimal.
       */
      total?: number | string | null;
      created_at?: string | null;
      expires_at?: string | null;
    };
  };
}

/**
 * Oportunidad creada
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface CrmOpportunityCreatedEvent {
  id: string;
  type: "crm.opportunity.created";
  created_at: string;
  api_version: "v1";
  data: {
    opportunity?: {
      title?: string | null;
      stage_name?: string | null;
      previous_stage_name?: string | null;
      currency?: string | null;
      lost_reason?: string | null;
      source?: string | null;
      id?: string;
      status?: "open" | "won" | "lost" | null;
      pipeline_id?: string | null;
      stage_id?: string | null;
      previous_stage_id?: string | null;
      contact_id?: string | null;
      owner_member_id?: string | null;
      /**
       * Importe decimal.
       */
      value?: number | string | null;
      expected_close_date?: string | null;
      closed_at?: string | null;
    };
  };
}

/**
 * Oportunidad cambiada de etapa
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface CrmOpportunityStageChangedEvent {
  id: string;
  type: "crm.opportunity.stage_changed";
  created_at: string;
  api_version: "v1";
  data: {
    opportunity?: {
      title?: string | null;
      stage_name?: string | null;
      previous_stage_name?: string | null;
      currency?: string | null;
      lost_reason?: string | null;
      source?: string | null;
      id?: string;
      status?: "open" | "won" | "lost" | null;
      pipeline_id?: string | null;
      stage_id?: string | null;
      previous_stage_id?: string | null;
      contact_id?: string | null;
      owner_member_id?: string | null;
      /**
       * Importe decimal.
       */
      value?: number | string | null;
      expected_close_date?: string | null;
      closed_at?: string | null;
    };
  };
}

/**
 * Oportunidad ganada
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface CrmOpportunityWonEvent {
  id: string;
  type: "crm.opportunity.won";
  created_at: string;
  api_version: "v1";
  data: {
    opportunity?: {
      title?: string | null;
      stage_name?: string | null;
      previous_stage_name?: string | null;
      currency?: string | null;
      lost_reason?: string | null;
      source?: string | null;
      id?: string;
      status?: "open" | "won" | "lost" | null;
      pipeline_id?: string | null;
      stage_id?: string | null;
      previous_stage_id?: string | null;
      contact_id?: string | null;
      owner_member_id?: string | null;
      /**
       * Importe decimal.
       */
      value?: number | string | null;
      expected_close_date?: string | null;
      closed_at?: string | null;
    };
  };
}

/**
 * Oportunidad perdida
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface CrmOpportunityLostEvent {
  id: string;
  type: "crm.opportunity.lost";
  created_at: string;
  api_version: "v1";
  data: {
    opportunity?: {
      title?: string | null;
      stage_name?: string | null;
      previous_stage_name?: string | null;
      currency?: string | null;
      lost_reason?: string | null;
      source?: string | null;
      id?: string;
      status?: "open" | "won" | "lost" | null;
      pipeline_id?: string | null;
      stage_id?: string | null;
      previous_stage_id?: string | null;
      contact_id?: string | null;
      owner_member_id?: string | null;
      /**
       * Importe decimal.
       */
      value?: number | string | null;
      expected_close_date?: string | null;
      closed_at?: string | null;
    };
  };
}

/**
 * Ejecución de flujo completada
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface WorkflowRunSucceededEvent {
  id: string;
  type: "workflow.run.succeeded";
  created_at: string;
  api_version: "v1";
  data: {
    run?: {
      workflow_name?: string | null;
      trigger_event?: string | null;
      error_code?: string | null;
      id?: string;
      workflow_id?: string | null;
      status?: "succeeded" | "partial" | "failed" | null;
      version_number?: number | null;
      steps_total?: number | null;
      steps_succeeded?: number | null;
      steps_failed?: number | null;
      started_at?: string | null;
      finished_at?: string | null;
    };
  };
}

/**
 * Ejecución de flujo con errores
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface WorkflowRunFailedEvent {
  id: string;
  type: "workflow.run.failed";
  created_at: string;
  api_version: "v1";
  data: {
    run?: {
      workflow_name?: string | null;
      trigger_event?: string | null;
      error_code?: string | null;
      id?: string;
      workflow_id?: string | null;
      status?: "succeeded" | "partial" | "failed" | null;
      version_number?: number | null;
      steps_total?: number | null;
      steps_succeeded?: number | null;
      steps_failed?: number | null;
      started_at?: string | null;
      finished_at?: string | null;
    };
  };
}

/**
 * Evento de prueba enviado desde el Panel
 *
 * Nexional envía un `POST` JSON a la URL HTTPS del destino. Responde con cualquier 2xx en menos de 10 s; cualquier otra respuesta o un error de red se reintenta tras 1 min, 5 min, 30 min, 2 h, 5 h, 10 h, 14 h y 20 h (9 intentos en unas 51 h). Un 410 o 50 fallos seguidos desactivan el destino. `data` contiene una lista cerrada de campos por evento; ignora los campos que no conozcas.
 */
export interface WebhookTestEvent {
  id: string;
  type: "webhook.test";
  created_at: string;
  api_version: "v1";
  data: {
    message?: string | null;
  };
}

/** Cualquier evento que Nexional puede enviar a tu destino. Distingue por `type`. */
export type WebhookEvent =
  | ContactCreatedEvent
  | ContactUpdatedEvent
  | MessageReceivedEvent
  | ReservationCreatedEvent
  | ReservationUpdatedEvent
  | ReservationConfirmedEvent
  | ReservationCancelledEvent
  | ReservationNoShowEvent
  | IncidentCreatedEvent
  | IncidentClosedEvent
  | LeadQualifiedEvent
  | MarketingPostPublishedEvent
  | MarketingPostFailedEvent
  | QuoteReadyEvent
  | CrmOpportunityCreatedEvent
  | CrmOpportunityStageChangedEvent
  | CrmOpportunityWonEvent
  | CrmOpportunityLostEvent
  | WorkflowRunSucceededEvent
  | WorkflowRunFailedEvent
  | WebhookTestEvent;

/** Tipos de evento conocidos por esta versión del SDK. */
export const WEBHOOK_EVENT_TYPES = [
  "contact.created",
  "contact.updated",
  "message.received",
  "reservation.created",
  "reservation.updated",
  "reservation.confirmed",
  "reservation.cancelled",
  "reservation.no_show",
  "incident.created",
  "incident.closed",
  "lead.qualified",
  "marketing.post.published",
  "marketing.post.failed",
  "quote.ready",
  "crm.opportunity.created",
  "crm.opportunity.stage_changed",
  "crm.opportunity.won",
  "crm.opportunity.lost",
  "workflow.run.succeeded",
  "workflow.run.failed",
  "webhook.test",
] as const;

export type WebhookEventType = (typeof WEBHOOK_EVENT_TYPES)[number];
