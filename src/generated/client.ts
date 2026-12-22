// Generado por scripts/generate.mjs desde openapi/openapi-v1.json. No editar a mano.
import type * as T from "./types.js";
import type { RequestOptions, Requester } from "../core.js";
import { PagePromise } from "../pagination.js";

export interface GetAvailabilityParams {
  service_id: string;
  /**
   * Día (AAAA-MM-DD) en la zona horaria de la empresa.
   */
  date: string;
  party_size?: number | null;
  resource_id?: string | null;
}

export interface GetMarketingMetricsParams {
  days?: number;
}

export interface GetModuleStatsParams {
  /**
   * Clave del bloque. Omite para listar los disponibles.
   */
  module?: string | null;
  /**
   * Últimos días hasta hoy. Se ignora si hay fechas.
   */
  days?: 7 | 14 | 30 | 90;
  /**
   * Primer día (AAAA-MM-DD), junto con date_to.
   */
  date_from?: string | null;
  /**
   * Último día incluido (AAAA-MM-DD). Máximo un año.
   */
  date_to?: string | null;
}

export interface GetPipelineSummaryParams {
  pipeline_id?: string | null;
  /**
   * Tamaño de página (1–100).
   */
  limit?: number;
  offset?: number;
}

export interface GetReservationSettingsParams {
  section?: "schedule" | "closures" | "rules";
  /**
   * Día concreto del horario, por ejemplo fri para viernes.
   */
  day?: "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun" | null;
  offset?: number;
}

export interface ListConnectionsParams {
  /**
   * Tamaño de página (1–100).
   */
  limit?: number;
  offset?: number;
}

export interface ListContactsParams {
  /**
   * Tamaño de página (1–100).
   */
  limit?: number;
  /**
   * `next_cursor` de la página anterior.
   */
  cursor?: string | null;
  search?: string | null;
  /**
   * Etiqueta exacta (#770).
   */
  tag?: string | null;
  /**
   * Estado del contacto (#770).
   */
  status?: string | null;
  /**
   * Interés de lead (#770).
   */
  lead_temperature?: string | null;
}

export interface ListConversationsParams {
  /**
   * Tamaño de página (1–100).
   */
  limit?: number;
  /**
   * `next_cursor` de la página anterior.
   */
  cursor?: string | null;
  status?: string | null;
  contact_id?: string | null;
}

export interface ListIncidentsParams {
  /**
   * Tamaño de página (1–100).
   */
  limit?: number;
  offset?: number;
  query?: string | null;
}

export interface ListKnowledgeDocumentsParams {
  /**
   * Tamaño de página (1–100).
   */
  limit?: number;
  offset?: number;
  query?: string | null;
}

export interface ListLeadsParams {
  /**
   * Tamaño de página (1–100).
   */
  limit?: number;
  offset?: number;
  query?: string | null;
  temperature?: "hot" | "warm" | "cold" | null;
}

export interface ListMessagesParams {
  /**
   * Tamaño de página (1–100).
   */
  limit?: number;
  /**
   * `next_cursor` de la página anterior.
   */
  cursor?: string | null;
}

export interface ListModulesParams {
  /**
   * Tamaño de página (1–100).
   */
  limit?: number;
  offset?: number;
}

export interface ListOpportunitiesParams {
  pipeline_id?: string | null;
  /**
   * Tamaño de página (1–100).
   */
  limit?: number;
  offset?: number;
  /**
   * Nombre de la oportunidad o del contacto.
   */
  query?: string | null;
}

export interface ListPostsParams {
  /**
   * Tamaño de página (1–100).
   */
  limit?: number;
  offset?: number;
  /**
   * Estado: draft, pending_approval, approved, scheduled, publishing, published, failed, needs_review
   */
  status?: string | null;
}

export interface ListQuotesParams {
  /**
   * collecting | needs_review | calculated | sent | accepted | rejected | expired | cancelled
   */
  status?: string | null;
  contact_id?: string | null;
  /**
   * Tamaño de página (1–100).
   */
  limit?: number;
  /**
   * `next_cursor` de la página anterior.
   */
  cursor?: string | null;
}

export interface ListReservationsParams {
  status?: string | null;
  contact_id?: string | null;
  /**
   * #770
   */
  service_id?: string | null;
  /**
   * #770: asignada a este recurso o pedida con él.
   */
  resource_id?: string | null;
  /**
   * Reservas que empiezan desde esta fecha (ISO 8601).
   */
  start_from?: string | null;
  start_to?: string | null;
  /**
   * Tamaño de página (1–100).
   */
  limit?: number;
  /**
   * `next_cursor` de la página anterior.
   */
  cursor?: string | null;
}

export interface ListReservationServicesParams {
  include_inactive?: boolean;
}

export interface ListSupplierInvoicesParams {
  /**
   * Tamaño de página (1–100).
   */
  limit?: number;
  offset?: number;
  query?: string | null;
  review_required?: boolean | null;
  /**
   * Estado de registro, p. ej. pending o applied.
   */
  status?: string | null;
  /**
   * Fecha de factura desde (incluida).
   */
  date_from?: string | null;
  /**
   * Fecha de factura hasta (incluida).
   */
  date_to?: string | null;
}

export interface ListWorkflowRunsParams {
  /**
   * queued | running | succeeded | failed | cancelled ...
   */
  status?: string | null;
  /**
   * Tamaño de página (1–100).
   */
  limit?: number;
  /**
   * `next_cursor` de la página anterior.
   */
  cursor?: string | null;
}

export interface ListWorkflowsParams {
  /**
   * Tamaño de página (1–100).
   */
  limit?: number;
  offset?: number;
  status?: "draft" | "active" | "paused" | "archived" | null;
  /**
   * Parte del nombre del flujo.
   */
  query?: string | null;
}

/** Métodos de la API REST v1. Cada nombre es el `operationId` estable del contrato. */
export abstract class GeneratedClient {
  protected abstract readonly requester: Requester;

  /**
   * Añadir una nota
   *
   * Scopes: `contacts:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /contacts/{contact_id}/notes`
   */
  addContactNote(contactId: string, body: T.NoteIn, options?: RequestOptions): Promise<T.ContactOut> {
    return this.requester.request<T.ContactOut>("POST", `/contacts/${encodeURIComponent(contactId)}/notes`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Añadir un documento de texto
   *
   * Scopes: `kb:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /kb/documents`
   */
  addKnowledgeText(body: T.KBTextDraft, options?: RequestOptions): Promise<T.KBDocumentCreated> {
    return this.requester.request<T.KBDocumentCreated>("POST", `/kb/documents`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Asignar una conversación
   *
   * Scopes: `inbox:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /conversations/{conversation_id}/assign`
   */
  assignConversation(conversationId: string, body: T.AssignIn, options?: RequestOptions): Promise<T.ConversationStateOut> {
    return this.requester.request<T.ConversationStateOut>("POST", `/conversations/${encodeURIComponent(conversationId)}/assign`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Cancelar una reserva
   *
   * Scopes: `reservations:write`.
   *
   * `POST /reservations/{reservation_id}/cancel`
   */
  cancelReservation(reservationId: string, options?: RequestOptions): Promise<T.ReservationOut> {
    return this.requester.request<T.ReservationOut>("POST", `/reservations/${encodeURIComponent(reservationId)}/cancel`, { query: undefined, body: undefined, idempotent: false }, options);
  }

  /**
   * Añadir o quitar etiquetas
   *
   * Scopes: `contacts:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /contacts/{contact_id}/tags`
   */
  changeContactTags(contactId: string, body: T.TagsChangeIn, options?: RequestOptions): Promise<T.ContactOut> {
    return this.requester.request<T.ContactOut>("POST", `/contacts/${encodeURIComponent(contactId)}/tags`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Comentar una incidencia
   *
   * Scopes: `incidents:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /incidents/{incident_id}/comments`
   */
  commentIncident(incidentId: string, body: T.IncidentCommentIn, options?: RequestOptions): Promise<T.IncidentDetail> {
    return this.requester.request<T.IncidentDetail>("POST", `/incidents/${encodeURIComponent(incidentId)}/comments`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Crear un contacto
   *
   * Scopes: `contacts:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /contacts`
   */
  createContact(body: T.ContactCreate, options?: RequestOptions): Promise<T.ContactOut> {
    return this.requester.request<T.ContactOut>("POST", `/contacts`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Crear una oportunidad
   *
   * Scopes: `crm:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /crm/opportunities`
   */
  createOpportunity(body: T.OpportunityIn, options?: RequestOptions): Promise<T.OpportunityOut> {
    return this.requester.request<T.OpportunityOut>("POST", `/crm/opportunities`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Crear un borrador de publicación
   *
   * Scopes: `marketing:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /marketing/posts`
   */
  createPostDraft(body: T.PostDraftIn, options?: RequestOptions): Promise<T.PostDraftOut> {
    return this.requester.request<T.PostDraftOut>("POST", `/marketing/posts`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Crear un presupuesto calculado (no se envía)
   *
   * Scopes: `quotes:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /quotes`
   */
  createQuote(body: T.QuoteDraft, options?: RequestOptions): Promise<T.QuoteCreatedOut> {
    return this.requester.request<T.QuoteCreatedOut>("POST", `/quotes`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Crear una reserva
   *
   * Scopes: `reservations:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /reservations`
   */
  createReservation(body: T.ReservationIn, options?: RequestOptions): Promise<T.ReservationOut> {
    return this.requester.request<T.ReservationOut>("POST", `/reservations`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Huecos libres de un día
   *
   * Scopes: `reservations:read`.
   *
   * `GET /reservations/availability`
   */
  getAvailability(params: GetAvailabilityParams, options?: RequestOptions): Promise<T.AvailabilityOut> {
    return this.requester.request<T.AvailabilityOut>("GET", `/reservations/availability`, { query: params, body: undefined, idempotent: false }, options);
  }

  /**
   * Consultar un contacto
   *
   * Scopes: `contacts:read`.
   *
   * `GET /contacts/{contact_id}`
   */
  getContact(contactId: string, options?: RequestOptions): Promise<T.ContactOut> {
    return this.requester.request<T.ContactOut>("GET", `/contacts/${encodeURIComponent(contactId)}`, { query: undefined, body: undefined, idempotent: false }, options);
  }

  /**
   * Consultar una conversación
   *
   * Scopes: `inbox:read`.
   *
   * `GET /conversations/{conversation_id}`
   */
  getConversation(conversationId: string, options?: RequestOptions): Promise<T.ConversationDetail> {
    return this.requester.request<T.ConversationDetail>("GET", `/conversations/${encodeURIComponent(conversationId)}`, { query: undefined, body: undefined, idempotent: false }, options);
  }

  /**
   * Consultar una incidencia
   *
   * Scopes: `incidents:read`.
   *
   * `GET /incidents/{incident_id}`
   */
  getIncident(incidentId: string, options?: RequestOptions): Promise<T.IncidentDetail> {
    return this.requester.request<T.IncidentDetail>("GET", `/incidents/${encodeURIComponent(incidentId)}`, { query: undefined, body: undefined, idempotent: false }, options);
  }

  /**
   * Métricas de redes sociales
   *
   * Scopes: `marketing:read`.
   *
   * `GET /marketing/metrics`
   */
  getMarketingMetrics(params?: GetMarketingMetricsParams, options?: RequestOptions): Promise<T.MetricsSummary> {
    return this.requester.request<T.MetricsSummary>("GET", `/marketing/metrics`, { query: params, body: undefined, idempotent: false }, options);
  }

  /**
   * Métricas por módulo
   *
   * Scopes: `stats:read`.
   *
   * `GET /stats/modules`
   */
  getModuleStats(params?: GetModuleStatsParams, options?: RequestOptions): Promise<T.StatsResult> {
    return this.requester.request<T.StatsResult>("GET", `/stats/modules`, { query: params, body: undefined, idempotent: false }, options);
  }

  /**
   * Consultar una oportunidad
   *
   * Scopes: `crm:read`.
   *
   * `GET /crm/opportunities/{opportunity_id}`
   */
  getOpportunity(opportunityId: string, options?: RequestOptions): Promise<T.OpportunityOut> {
    return this.requester.request<T.OpportunityOut>("GET", `/crm/opportunities/${encodeURIComponent(opportunityId)}`, { query: undefined, body: undefined, idempotent: false }, options);
  }

  /**
   * Resumen de embudos del CRM
   *
   * Scopes: `crm:read`.
   *
   * Devuelve la primera página; recorre todas con `for await (const item of ...)`.
   *
   * `GET /crm/pipelines`
   */
  getPipelineSummary(params?: GetPipelineSummaryParams, options?: RequestOptions): PagePromise<T.PipelineSummary, T.StageTotal> {
    return new PagePromise<T.PipelineSummary, T.StageTotal>(
      (q) => this.requester.request<T.PipelineSummary>("GET", `/crm/pipelines`, { query: q, body: undefined, idempotent: false }, options),
      { ...params },
      { itemsKey: "items", nextKey: "next_offset", param: "offset" },
    );
  }

  /**
   * Consultar una publicación
   *
   * Scopes: `marketing:read`.
   *
   * `GET /marketing/posts/{post_id}`
   */
  getPost(postId: string, options?: RequestOptions): Promise<T.PostDetail> {
    return this.requester.request<T.PostDetail>("GET", `/marketing/posts/${encodeURIComponent(postId)}`, { query: undefined, body: undefined, idempotent: false }, options);
  }

  /**
   * Consultar un presupuesto
   *
   * Scopes: `quotes:read`.
   *
   * `GET /quotes/{quote_id}`
   */
  getQuote(quoteId: string, options?: RequestOptions): Promise<T.QuoteDetail> {
    return this.requester.request<T.QuoteDetail>("GET", `/quotes/${encodeURIComponent(quoteId)}`, { query: undefined, body: undefined, idempotent: false }, options);
  }

  /**
   * Consultar una reserva
   *
   * Scopes: `reservations:read`.
   *
   * `GET /reservations/{reservation_id}`
   */
  getReservation(reservationId: string, options?: RequestOptions): Promise<T.ReservationOut> {
    return this.requester.request<T.ReservationOut>("GET", `/reservations/${encodeURIComponent(reservationId)}`, { query: undefined, body: undefined, idempotent: false }, options);
  }

  /**
   * Configuración de reservas
   *
   * Scopes: `reservations:read`.
   *
   * `GET /reservations/settings`
   */
  getReservationSettings(params?: GetReservationSettingsParams, options?: RequestOptions): Promise<T.ReservationSettings> {
    return this.requester.request<T.ReservationSettings>("GET", `/reservations/settings`, { query: params, body: undefined, idempotent: false }, options);
  }

  /**
   * Consultar un flujo
   *
   * Scopes: `integrations:read`.
   *
   * `GET /workflows/{workflow_id}`
   */
  getWorkflow(workflowId: string, options?: RequestOptions): Promise<T.FlowDetail> {
    return this.requester.request<T.FlowDetail>("GET", `/workflows/${encodeURIComponent(workflowId)}`, { query: undefined, body: undefined, idempotent: false }, options);
  }

  /**
   * Personas que pueden recibir conversaciones (#772)
   *
   * Scopes: `inbox:read`.
   *
   * `GET /inbox/assignees`
   */
  listAssignees(options?: RequestOptions): Promise<T.AssigneesList> {
    return this.requester.request<T.AssigneesList>("GET", `/inbox/assignees`, { query: undefined, body: undefined, idempotent: false }, options);
  }

  /**
   * Estado de las conexiones
   *
   * Scopes: `connections:read`.
   *
   * Devuelve la primera página; recorre todas con `for await (const item of ...)`.
   *
   * `GET /connections`
   */
  listConnections(params?: ListConnectionsParams, options?: RequestOptions): PagePromise<T.QueryPageConnectionStatus, T.ConnectionStatus> {
    return new PagePromise<T.QueryPageConnectionStatus, T.ConnectionStatus>(
      (q) => this.requester.request<T.QueryPageConnectionStatus>("GET", `/connections`, { query: q, body: undefined, idempotent: false }, options),
      { ...params },
      { itemsKey: "items", nextKey: "next_offset", param: "offset" },
    );
  }

  /**
   * Leads de un contacto (uno por conversación)
   *
   * Scopes: `leads:read`.
   *
   * `GET /contacts/{contact_id}/leads`
   */
  listContactLeads(contactId: string, options?: RequestOptions): Promise<T.ContactLeads> {
    return this.requester.request<T.ContactLeads>("GET", `/contacts/${encodeURIComponent(contactId)}/leads`, { query: undefined, body: undefined, idempotent: false }, options);
  }

  /**
   * Listar contactos
   *
   * Scopes: `contacts:read`.
   *
   * Devuelve la primera página; recorre todas con `for await (const item of ...)`.
   *
   * `GET /contacts`
   */
  listContacts(params?: ListContactsParams, options?: RequestOptions): PagePromise<T.ContactPage, T.ContactOut> {
    return new PagePromise<T.ContactPage, T.ContactOut>(
      (q) => this.requester.request<T.ContactPage>("GET", `/contacts`, { query: q, body: undefined, idempotent: false }, options),
      { ...params },
      { itemsKey: "data", nextKey: "next_cursor", param: "cursor" },
    );
  }

  /**
   * Listar conversaciones
   *
   * Scopes: `inbox:read`.
   *
   * Devuelve la primera página; recorre todas con `for await (const item of ...)`.
   *
   * `GET /conversations`
   */
  listConversations(params?: ListConversationsParams, options?: RequestOptions): PagePromise<T.ConversationPage, T.ConversationOut> {
    return new PagePromise<T.ConversationPage, T.ConversationOut>(
      (q) => this.requester.request<T.ConversationPage>("GET", `/conversations`, { query: q, body: undefined, idempotent: false }, options),
      { ...params },
      { itemsKey: "data", nextKey: "next_cursor", param: "cursor" },
    );
  }

  /**
   * Incidencias de clientes
   *
   * Scopes: `incidents:read`.
   *
   * Devuelve la primera página; recorre todas con `for await (const item of ...)`.
   *
   * `GET /incidents`
   */
  listIncidents(params?: ListIncidentsParams, options?: RequestOptions): PagePromise<T.QueryPageIncident, T.Incident> {
    return new PagePromise<T.QueryPageIncident, T.Incident>(
      (q) => this.requester.request<T.QueryPageIncident>("GET", `/incidents`, { query: q, body: undefined, idempotent: false }, options),
      { ...params },
      { itemsKey: "items", nextKey: "next_offset", param: "offset" },
    );
  }

  /**
   * Documentos de la base de conocimiento
   *
   * Scopes: `kb:read`.
   *
   * Devuelve la primera página; recorre todas con `for await (const item of ...)`.
   *
   * `GET /kb/documents`
   */
  listKnowledgeDocuments(params?: ListKnowledgeDocumentsParams, options?: RequestOptions): PagePromise<T.QueryPageDocument, T.Document> {
    return new PagePromise<T.QueryPageDocument, T.Document>(
      (q) => this.requester.request<T.QueryPageDocument>("GET", `/kb/documents`, { query: q, body: undefined, idempotent: false }, options),
      { ...params },
      { itemsKey: "items", nextKey: "next_offset", param: "offset" },
    );
  }

  /**
   * Leads cualificados
   *
   * Scopes: `leads:read`.
   *
   * Devuelve la primera página; recorre todas con `for await (const item of ...)`.
   *
   * `GET /leads`
   */
  listLeads(params?: ListLeadsParams, options?: RequestOptions): PagePromise<T.QueryPageQualifiedContact, T.QualifiedContact> {
    return new PagePromise<T.QueryPageQualifiedContact, T.QualifiedContact>(
      (q) => this.requester.request<T.QueryPageQualifiedContact>("GET", `/leads`, { query: q, body: undefined, idempotent: false }, options),
      { ...params },
      { itemsKey: "items", nextKey: "next_offset", param: "offset" },
    );
  }

  /**
   * Mensajes de una conversación (más recientes primero)
   *
   * Scopes: `inbox:read`.
   *
   * Devuelve la primera página; recorre todas con `for await (const item of ...)`.
   *
   * `GET /conversations/{conversation_id}/messages`
   */
  listMessages(conversationId: string, params?: ListMessagesParams, options?: RequestOptions): PagePromise<T.MessagePage, T.MessageOut> {
    return new PagePromise<T.MessagePage, T.MessageOut>(
      (q) => this.requester.request<T.MessagePage>("GET", `/conversations/${encodeURIComponent(conversationId)}/messages`, { query: q, body: undefined, idempotent: false }, options),
      { ...params },
      { itemsKey: "data", nextKey: "next_cursor", param: "cursor" },
    );
  }

  /**
   * Módulos activos
   *
   * Scopes: `stats:read`.
   *
   * Devuelve la primera página; recorre todas con `for await (const item of ...)`.
   *
   * `GET /modules`
   */
  listModules(params?: ListModulesParams, options?: RequestOptions): PagePromise<T.QueryPageActiveModule, T.ActiveModule> {
    return new PagePromise<T.QueryPageActiveModule, T.ActiveModule>(
      (q) => this.requester.request<T.QueryPageActiveModule>("GET", `/modules`, { query: q, body: undefined, idempotent: false }, options),
      { ...params },
      { itemsKey: "items", nextKey: "next_offset", param: "offset" },
    );
  }

  /**
   * Oportunidades abiertas del CRM
   *
   * Scopes: `crm:read`.
   *
   * Devuelve la primera página; recorre todas con `for await (const item of ...)`.
   *
   * `GET /crm/opportunities`
   */
  listOpportunities(params?: ListOpportunitiesParams, options?: RequestOptions): PagePromise<T.PendingOpportunities, T.PendingOpportunity> {
    return new PagePromise<T.PendingOpportunities, T.PendingOpportunity>(
      (q) => this.requester.request<T.PendingOpportunities>("GET", `/crm/opportunities`, { query: q, body: undefined, idempotent: false }, options),
      { ...params },
      { itemsKey: "items", nextKey: "next_offset", param: "offset" },
    );
  }

  /**
   * Embudos del CRM con sus etapas (ids)
   *
   * Scopes: `crm:read`.
   *
   * `GET /crm/pipelines/stages`
   */
  listPipelines(options?: RequestOptions): Promise<T.PipelinesList> {
    return this.requester.request<T.PipelinesList>("GET", `/crm/pipelines/stages`, { query: undefined, body: undefined, idempotent: false }, options);
  }

  /**
   * Publicaciones de marketing
   *
   * Scopes: `marketing:read`.
   *
   * `GET /marketing/posts`
   */
  listPosts(params?: ListPostsParams, options?: RequestOptions): Promise<T.PostList> {
    return this.requester.request<T.PostList>("GET", `/marketing/posts`, { query: params, body: undefined, idempotent: false }, options);
  }

  /**
   * Presupuestos
   *
   * Scopes: `quotes:read`.
   *
   * Devuelve la primera página; recorre todas con `for await (const item of ...)`.
   *
   * `GET /quotes`
   */
  listQuotes(params?: ListQuotesParams, options?: RequestOptions): PagePromise<T.QuotesPage, T.QuoteItem> {
    return new PagePromise<T.QuotesPage, T.QuoteItem>(
      (q) => this.requester.request<T.QuotesPage>("GET", `/quotes`, { query: q, body: undefined, idempotent: false }, options),
      { ...params },
      { itemsKey: "items", nextKey: "next_cursor", param: "cursor" },
    );
  }

  /**
   * Plantillas de presupuesto activas y sus preguntas
   *
   * Scopes: `quotes:read`.
   *
   * `GET /quotes/templates`
   */
  listQuoteTemplates(options?: RequestOptions): Promise<T.TemplatesList> {
    return this.requester.request<T.TemplatesList>("GET", `/quotes/templates`, { query: undefined, body: undefined, idempotent: false }, options);
  }

  /**
   * Listar reservas
   *
   * Scopes: `reservations:read`.
   *
   * Devuelve la primera página; recorre todas con `for await (const item of ...)`.
   *
   * `GET /reservations`
   */
  listReservations(params?: ListReservationsParams, options?: RequestOptions): PagePromise<T.ReservationPage, T.ReservationOut> {
    return new PagePromise<T.ReservationPage, T.ReservationOut>(
      (q) => this.requester.request<T.ReservationPage>("GET", `/reservations`, { query: q, body: undefined, idempotent: false }, options),
      { ...params },
      { itemsKey: "data", nextKey: "next_cursor", param: "cursor" },
    );
  }

  /**
   * Servicios reservables y sus recursos
   *
   * Scopes: `reservations:read`.
   *
   * `GET /reservations/services`
   */
  listReservationServices(params?: ListReservationServicesParams, options?: RequestOptions): Promise<T.ServicesList> {
    return this.requester.request<T.ServicesList>("GET", `/reservations/services`, { query: params, body: undefined, idempotent: false }, options);
  }

  /**
   * Facturas de proveedor (sin archivo ni NIF completo, #773)
   *
   * Scopes: `invoices:read`.
   *
   * Devuelve la primera página; recorre todas con `for await (const item of ...)`.
   *
   * `GET /supplier-invoices`
   */
  listSupplierInvoices(params?: ListSupplierInvoicesParams, options?: RequestOptions): PagePromise<T.QueryPageSupplierInvoice, T.SupplierInvoice> {
    return new PagePromise<T.QueryPageSupplierInvoice, T.SupplierInvoice>(
      (q) => this.requester.request<T.QueryPageSupplierInvoice>("GET", `/supplier-invoices`, { query: q, body: undefined, idempotent: false }, options),
      { ...params },
      { itemsKey: "items", nextKey: "next_offset", param: "offset" },
    );
  }

  /**
   * Ejecuciones de un flujo
   *
   * Scopes: `integrations:read`.
   *
   * Devuelve la primera página; recorre todas con `for await (const item of ...)`.
   *
   * `GET /workflows/{workflow_id}/runs`
   */
  listWorkflowRuns(workflowId: string, params?: ListWorkflowRunsParams, options?: RequestOptions): PagePromise<T.RunsPage, T.RunItem> {
    return new PagePromise<T.RunsPage, T.RunItem>(
      (q) => this.requester.request<T.RunsPage>("GET", `/workflows/${encodeURIComponent(workflowId)}/runs`, { query: q, body: undefined, idempotent: false }, options),
      { ...params },
      { itemsKey: "items", nextKey: "next_cursor", param: "cursor" },
    );
  }

  /**
   * Flujos de la empresa
   *
   * Scopes: `integrations:read`.
   *
   * Devuelve la primera página; recorre todas con `for await (const item of ...)`.
   *
   * `GET /workflows`
   */
  listWorkflows(params?: ListWorkflowsParams, options?: RequestOptions): PagePromise<T.QueryPageFlowSummary, T.FlowSummary> {
    return new PagePromise<T.QueryPageFlowSummary, T.FlowSummary>(
      (q) => this.requester.request<T.QueryPageFlowSummary>("GET", `/workflows`, { query: q, body: undefined, idempotent: false }, options),
      { ...params },
      { itemsKey: "items", nextKey: "next_offset", param: "offset" },
    );
  }

  /**
   * Mover una oportunidad de etapa (ganar o perder incluido)
   *
   * Scopes: `crm:write`.
   *
   * `POST /crm/opportunities/{opportunity_id}/move`
   */
  moveOpportunity(opportunityId: string, body: T.OpportunityMove, options?: RequestOptions): Promise<T.OpportunityOut> {
    return this.requester.request<T.OpportunityOut>("POST", `/crm/opportunities/${encodeURIComponent(opportunityId)}/move`, { query: undefined, body: body, idempotent: false }, options);
  }

  /**
   * Abrir una incidencia
   *
   * Scopes: `incidents:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /incidents`
   */
  openIncident(body: T.IncidentDraft, options?: RequestOptions): Promise<T.IncidentDetail> {
    return this.requester.request<T.IncidentDetail>("POST", `/incidents`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Mover una reserva
   *
   * Scopes: `reservations:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /reservations/{reservation_id}/reschedule`
   */
  rescheduleReservation(reservationId: string, body: T.RescheduleIn, options?: RequestOptions): Promise<T.ReservationOut> {
    return this.requester.request<T.ReservationOut>("POST", `/reservations/${encodeURIComponent(reservationId)}/reschedule`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Ejecutar un flujo con disparador «Ejecución manual»
   *
   * Scopes: `workflows:run`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /workflows/{workflow_id}/runs`
   */
  runWorkflow(workflowId: string, body?: T.WorkflowRunIn | null, options?: RequestOptions): Promise<T.WorkflowRunOut> {
    return this.requester.request<T.WorkflowRunOut>("POST", `/workflows/${encodeURIComponent(workflowId)}/runs`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Programar o publicar ya una publicación aprobada
   *
   * Scopes: `marketing:publish`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /marketing/posts/{post_id}/schedule`
   */
  schedulePost(postId: string, body: T.PostScheduleIn, options?: RequestOptions): Promise<T.PostDetail> {
    return this.requester.request<T.PostDetail>("POST", `/marketing/posts/${encodeURIComponent(postId)}/schedule`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Responder en una conversación
   *
   * Scopes: `inbox:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /conversations/{conversation_id}/messages`
   */
  sendMessage(conversationId: string, body: T.SendMessageIn, options?: RequestOptions): Promise<T.SentMessageOut> {
    return this.requester.request<T.SentMessageOut>("POST", `/conversations/${encodeURIComponent(conversationId)}/messages`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Enviar un presupuesto al cliente
   *
   * Scopes: `quotes:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /quotes/{quote_id}/send`
   */
  sendQuote(quoteId: string, body: T.QuoteSendIn, options?: RequestOptions): Promise<T.QuoteSentOut> {
    return this.requester.request<T.QuoteSentOut>("POST", `/quotes/${encodeURIComponent(quoteId)}/send`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Cerrar, reabrir o pasar al Equipo
   *
   * Scopes: `inbox:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /conversations/{conversation_id}/status`
   */
  setConversationStatus(conversationId: string, body: T.ConversationStatusIn, options?: RequestOptions): Promise<T.ConversationStateOut> {
    return this.requester.request<T.ConversationStateOut>("POST", `/conversations/${encodeURIComponent(conversationId)}/status`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Cambiar el estado de una incidencia
   *
   * Scopes: `incidents:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /incidents/{incident_id}/status`
   */
  setIncidentStatus(incidentId: string, body: T.IncidentStatusIn, options?: RequestOptions): Promise<T.IncidentDetail> {
    return this.requester.request<T.IncidentDetail>("POST", `/incidents/${encodeURIComponent(incidentId)}/status`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Cambiar el estado de un lead
   *
   * Scopes: `leads:write`.
   *
   * Envía una `Idempotency-Key` automática (o la tuya en `options.idempotencyKey`): reintentar es seguro.
   *
   * `POST /leads/{lead_id}/status`
   */
  setLeadStatus(leadId: string, body: T.LeadStatusIn, options?: RequestOptions): Promise<T.LeadStatusOut> {
    return this.requester.request<T.LeadStatusOut>("POST", `/leads/${encodeURIComponent(leadId)}/status`, { query: undefined, body: body, idempotent: true }, options);
  }

  /**
   * Enviar un borrador a aprobación
   *
   * Scopes: `marketing:write`.
   *
   * `POST /marketing/posts/{post_id}/submit`
   */
  submitPost(postId: string, options?: RequestOptions): Promise<T.PostDetail> {
    return this.requester.request<T.PostDetail>("POST", `/marketing/posts/${encodeURIComponent(postId)}/submit`, { query: undefined, body: undefined, idempotent: false }, options);
  }

  /**
   * Desprogramar una publicación que aún no ha empezado a enviarse
   *
   * Scopes: `marketing:publish`.
   *
   * `POST /marketing/posts/{post_id}/unschedule`
   */
  unschedulePost(postId: string, options?: RequestOptions): Promise<T.PostDetail> {
    return this.requester.request<T.PostDetail>("POST", `/marketing/posts/${encodeURIComponent(postId)}/unschedule`, { query: undefined, body: undefined, idempotent: false }, options);
  }

  /**
   * Actualizar un contacto
   *
   * Scopes: `contacts:write`.
   *
   * `PATCH /contacts/{contact_id}`
   */
  updateContact(contactId: string, body: T.ContactUpdate, options?: RequestOptions): Promise<T.ContactOut> {
    return this.requester.request<T.ContactOut>("PATCH", `/contacts/${encodeURIComponent(contactId)}`, { query: undefined, body: body, idempotent: false }, options);
  }

  /**
   * Actualizar una oportunidad
   *
   * Scopes: `crm:write`.
   *
   * `PATCH /crm/opportunities/{opportunity_id}`
   */
  updateOpportunity(opportunityId: string, body: T.OpportunityPatch, options?: RequestOptions): Promise<T.OpportunityOut> {
    return this.requester.request<T.OpportunityOut>("PATCH", `/crm/opportunities/${encodeURIComponent(opportunityId)}`, { query: undefined, body: body, idempotent: false }, options);
  }
}
