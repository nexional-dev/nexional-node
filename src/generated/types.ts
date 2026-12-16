// Generado por scripts/generate.mjs desde openapi/openapi-v1.json. No editar a mano.
/* eslint-disable */

export interface ActiveModule {
  key: string;
  name: string;
  path: string;
  editable_from_copilot?: string[];
}

export interface AssignIn {
  /**
   * Id de miembro del equipo, o null para quitar la asignación.
   */
  member_id: string | null;
}

export interface Assignee {
  member_id: string;
  name: string;
}

export interface AssigneesList {
  /**
   * false: la empresa ha desactivado la asignación manual.
   */
  manual_assignment: boolean;
  /**
   * Personas que pueden recibir conversaciones.
   */
  items: Assignee[];
}

export interface AvailabilityOut {
  service_id: string;
  date: string;
  timezone: string;
  slots: SlotOut[];
}

export interface BlockedFunction {
  code: string;
  action: string;
  message: string;
}

export interface ChannelOut {
  id: string;
  type: string;
  name: string | null;
}

export interface Closure {
  date_from: string;
  date_to: string;
  all_day: boolean;
  start?: string | null;
  end?: string | null;
  label?: string;
}

export interface ConnectionStatus {
  id: string;
  provider: string;
  product: string;
  name: string;
  status: string;
  health: string;
  blocks: BlockedFunction[];
}

export interface ContactCreate {
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  external_ref?: string | null;
  tags?: string[];
  notes?: string | null;
}

export interface ContactLead {
  /**
   * lead_id para lead_qualifier.set_status.
   */
  id: string;
  conversation_id: string;
  status: "open" | "qualified" | "closed";
  temperature: string;
  score: number;
  urgency: string;
  updated_at: string | null;
}

export interface ContactLeads {
  contact_id: string;
  /**
   * Un lead por conversación, del más reciente al más antiguo.
   */
  items: ContactLead[];
}

export interface ContactOut {
  id: string;
  name: string | null;
  email: string | null;
  phone: string | null;
  external_ref: string | null;
  status: string;
  tags: string[];
  created_at: string;
  updated_at: string;
  lead?: LeadOut | null;
}

export interface ContactPage {
  data: ContactOut[];
  /**
   * Cursor de la página siguiente; null en la última.
   */
  next_cursor: string | null;
}

export interface ContactUpdate {
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  external_ref?: string | null;
  tags?: string[] | null;
  notes?: string | null;
  /**
   * Concurrencia optimista: si el contacto cambió desde entonces, responde 409.
   */
  expected_updated_at?: string | null;
}

export interface ConversationDetail {
  id: string;
  contact_id: string;
  contact_name: string | null;
  channel_id: string;
  /**
   * Tipo de canal: whatsapp, instagram, telegram, webchat...
   */
  channel: string;
  channel_name: string | null;
  status: string;
  last_message_at: string | null;
  created_at: string;
  /**
   * false: WhatsApp/Instagram con la ventana de 24 h cerrada; no se puede responder.
   */
  window_open: boolean;
  /**
   * El canal está activo, admite respuestas y el contacto no está bloqueado.
   */
  can_reply: boolean;
}

export interface ConversationOut {
  id: string;
  contact_id: string;
  channel: ChannelOut;
  status: string;
  last_message_at: string | null;
  created_at: string;
}

export interface ConversationPage {
  data: ConversationOut[];
  next_cursor: string | null;
}

export interface ConversationStateOut {
  id: string;
  status: string;
  member_id: string | null;
}

export interface ConversationStatusIn {
  /**
   * open: atención automática; human: al Equipo; closed: cerrada.
   */
  status: "open" | "human" | "closed";
}

export interface Document {
  id: string;
  title: string;
  kind: string;
  status: string;
}

export interface ErrorResponse {
  detail: ErrorDetail;
}

export interface ErrorDetail {
  /**
   * Código estable del error, p. ej. `contact.not_found`.
   */
  code: string;
  /**
   * authentication | permission | not_found | conflict | validation | limit | unavailable | internal
   */
  category: string;
  /**
   * Texto para personas. Puede cambiar: no lo compares.
   */
  message: string;
  consequence?: string | null;
  /**
   * Si reintentar la misma petición puede funcionar.
   */
  retryable?: boolean;
  action?: string | null;
  /**
   * Datos del error; en 422, el mensaje de cada campo inválido.
   */
  fields?: Record<string, unknown> | null;
  /**
   * Identificador de la petición para soporte.
   */
  request_id?: string | null;
  /**
   * Solo en 422 de validación: detalle de cada campo.
   */
  errors?: {
    loc?: Array<string | number>;
    msg?: string;
    type?: string;
  }[];
}

export interface FlowDetail {
  id: string;
  name: string;
  status: string;
  trigger_event: string;
  last_run_status: string | null;
  last_run_at: string | null;
  updated_at: string | null;
  description: string | null;
  /**
   * Tiene una versión publicada.
   */
  published: boolean;
  /**
   * Número de la versión publicada.
   */
  version: number | null;
  /**
   * Resumen del disparador publicado (tipo y programación).
   */
  trigger: Record<string, unknown> | null;
  /**
   * Pasos de la versión publicada, sin contar el disparador.
   */
  steps: number;
}

export interface FlowSummary {
  id: string;
  name: string;
  status: string;
  trigger_event: string;
  last_run_status: string | null;
  last_run_at: string | null;
  updated_at: string | null;
}

export interface FollowerGrowth {
  start: number;
  current: number;
  growth: number | null;
  growth_pct: number | null;
  since: string | null;
  captured_at: string | null;
}

export interface Incident {
  id: string;
  title: string;
  status: string;
  priority: string;
  created_at: string;
}

export interface IncidentCommentIn {
  text: string;
}

export interface IncidentDetail {
  id: string;
  title: string;
  status: string;
  priority: string;
  created_at: string;
  kind: string;
  module: string;
  categories: string[];
  description: string;
  assigned_member_id: string | null;
  updated_at: string | null;
  closed_at: string | null;
}

export interface IncidentDraft {
  /**
   * Qué le pasa al cliente. Es el texto principal de la incidencia.
   */
  description: string;
  priority?: "normal" | "alta" | "urgente";
  /**
   * Tipo de incidencia; se usa como título si se indica.
   */
  category?: string | null;
  /**
   * Datos de contexto (pedido, cliente, canal...). Sin contraseñas ni datos de pago.
   */
  context?: string | null;
}

export interface IncidentStatusIn {
  status: "open" | "in_progress" | "resolved" | "closed";
  priority?: "normal" | "alta" | "urgente" | null;
}

export interface KBDocumentCreated {
  id: string;
  title: string;
  kind: string;
  status: string;
  created_at?: string | null;
}

export interface KBTextDraft {
  /**
   * Información confirmada de tu negocio (precios, horarios, políticas...). El Bot la usará al responder.
   */
  text: string;
  /**
   * Si se omite, se genera a partir del texto.
   */
  title?: string;
  /**
   * Limita el documento a estos tipos de canal (p. ej. whatsapp, webchat). Vacío: todos.
   */
  channel_types?: string[];
}

export interface LeadOut {
  /**
   * hot | warm | cold
   */
  temperature: string | null;
  score: number | null;
  scored_at: string | null;
  origin: string | null;
}

export interface LeadStatusIn {
  status: "open" | "qualified" | "closed";
}

export interface LeadStatusOut {
  id: string;
  contact_id: string | null;
  conversation_id: string;
  status: string;
}

export interface MessageOut {
  id: string;
  /**
   * inbound | outbound
   */
  direction: string;
  sender_type: string;
  text: string | null;
  has_media: boolean;
  sent_at: string;
}

export interface MessagePage {
  data: MessageOut[];
  next_cursor: string | null;
}

export interface Metric {
  label: string;
  value: number | string | null;
}

export interface MetricsSummary {
  days: number;
  networks: NetworkMetrics[];
  totals: Record<string, number>;
  has_data: boolean;
}

export interface NetworkMetrics {
  network: string;
  posts_published: number;
  posts_with_metrics: number;
  metrics: Record<string, number>;
  followers?: FollowerGrowth | null;
}

export interface NoteIn {
  text: string;
}

export interface OpportunityIn {
  title: string;
  pipeline_id?: string | null;
  stage_id?: string | null;
  contact_id?: string | null;
  owner_member_id?: string | null;
  value?: number | string;
  currency?: string;
  expected_close_date?: string | null;
  notes?: string;
}

export interface OpportunityMove {
  stage_id: string;
  position?: number | null;
  version?: number | null;
  lost_reason?: string | null;
}

export interface OpportunityOut {
  id: string;
  pipeline_id: string;
  stage_id: string;
  contact_id: string | null;
  owner_member_id: string | null;
  title: string;
  value: string;
  currency: string;
  /**
   * open | won | lost
   */
  status: string;
  expected_close_date: string | null;
  notes: string | null;
  lost_reason: string | null;
  source: string;
  version: number;
  closed_at: string | null;
  created_at: string | null;
  updated_at: string | null;
}

export interface OpportunityPatch {
  /**
   * Versión leída; si cambió entretanto → 409.
   */
  version?: number | null;
  title?: string | null;
  contact_id?: string | null;
  owner_member_id?: string | null;
  value?: number | string | null;
  currency?: string | null;
  expected_close_date?: string | null;
  notes?: string | null;
}

export interface PendingOpportunities {
  total: number;
  items: PendingOpportunity[];
  next_offset: number | null;
}

export interface PendingOpportunity {
  id: string;
  title: string;
  expected_close_date: string | null;
  value: string;
  currency: string;
}

export interface PipelineItem {
  id: string;
  name: string;
  is_default: boolean;
  stages: StageItem[];
}

export interface PipelineSummary {
  items: StageTotal[];
  next_offset: number | null;
}

export interface PipelinesList {
  items: PipelineItem[];
}

export interface PostDetail {
  id: string;
  title: string;
  body: string;
  status: string;
  media_urls: string[];
  link_url: string | null;
  desired_at: string | null;
  scheduled_at: string | null;
  published_at: string | null;
  rejection_reason: string | null;
  created_at: string | null;
  updated_at: string | null;
  /**
   * Un destino por red: su estado no se declara publicado si sigue pendiente.
   */
  targets: PostTargetStatus[];
}

export interface PostDraftIn {
  title?: string;
  body: string;
  networks: Array<"facebook_page" | "instagram" | "linkedin" | "threads" | "tiktok">;
  /**
   * Fecha deseada; se programa al aprobarla en el Panel.
   */
  desired_at?: string | null;
}

export interface PostDraftOut {
  /**
   * null con claves de prueba: no se guarda nada.
   */
  id: string | null;
  /**
   * draft | simulated
   */
  status: string;
  title: string;
  networks: string[];
  desired_at: string | null;
}

export interface PostList {
  items: PostSummary[];
  total: number;
  limit: number;
  offset: number;
}

export interface PostScheduleIn {
  /**
   * Con zona horaria; máximo un año. Sin fecha: publicar ya.
   */
  scheduled_at?: string | null;
}

export interface PostSummary {
  id: string;
  title: string;
  status: string;
  scheduled_at: string | null;
  published_at: string | null;
}

export interface PostTargetStatus {
  network: string;
  /**
   * Estado de la entrega en esa red (p. ej. pending, published, failed, ambiguous).
   */
  status: string;
  connection_name?: string | null;
  external_url?: string | null;
  error?: string | null;
  published_at?: string | null;
}

export interface QualifiedContact {
  id: string;
  display_name: string | null;
  lead_temperature: "hot" | "warm" | "cold";
  lead_score: number | null;
}

export interface QueryPageActiveModule {
  items: ActiveModule[];
  next_offset: number | null;
}

export interface QueryPageConnectionStatus {
  items: ConnectionStatus[];
  next_offset: number | null;
}

export interface QueryPageDocument {
  items: Document[];
  next_offset: number | null;
}

export interface QueryPageFlowSummary {
  items: FlowSummary[];
  next_offset: number | null;
}

export interface QueryPageIncident {
  items: Incident[];
  next_offset: number | null;
}

export interface QueryPageQualifiedContact {
  items: QualifiedContact[];
  next_offset: number | null;
}

export interface QueryPageSupplierInvoice {
  items: SupplierInvoice[];
  next_offset: number | null;
}

export interface QuestionOption {
  value: string;
  label: string;
}

export interface QuoteAnswer {
  key: string;
  label: string;
  value: string;
}

export interface QuoteCreatedOut {
  /**
   * null con claves de prueba: solo se calcula.
   */
  id: string | null;
  /**
   * calculated | needs_review | simulated
   */
  status: string;
  total_amount: string;
  currency: string;
  template_id: string | null;
  contact_id: string | null;
}

export interface QuoteDetail {
  id: string;
  reference: string;
  status: string;
  total_amount: string;
  currency: string;
  template_id: string | null;
  template_name: string | null;
  contact_id: string | null;
  contact_name: string | null;
  created_at: string;
  expires_at: string | null;
  subtotal_amount: string;
  discount_amount: string;
  tax_amount: string;
  summary_text: string;
  answers: QuoteAnswer[];
  /**
   * Líneas del cálculo (concepto e importe), tal como las generó la plantilla.
   */
  lines: Array<Record<string, unknown>>;
  sent_at: string | null;
  accepted_at: string | null;
  cancelled_at: string | null;
  pdf_available: boolean;
}

export interface QuoteDraft {
  /**
   * Plantilla activa de quotes.templates.
   */
  template_id: string;
  /**
   * Respuestas por clave de pregunta. Las obligatorias son necesarias.
   */
  answers: Record<string, unknown>;
  contact_id?: string | null;
  language?: string;
}

export interface QuoteItem {
  id: string;
  reference: string;
  status: string;
  total_amount: string;
  currency: string;
  template_id: string | null;
  template_name: string | null;
  contact_id: string | null;
  contact_name: string | null;
  created_at: string;
  expires_at: string | null;
}

export interface QuoteSendIn {
  /**
   * Conversación del cliente por la que se envía.
   */
  conversation_id: string;
}

export interface QuoteSentOut {
  quote_id: string;
  /**
   * sent | simulated
   */
  status: string;
  conversation_id: string;
  channel: string;
  /**
   * null con claves de prueba: no se envía nada.
   */
  message_id: string | null;
}

export interface QuotesPage {
  /**
   * Más recientes primero.
   */
  items: QuoteItem[];
  next_cursor: string | null;
}

export interface RescheduleIn {
  /**
   * Nuevo inicio con zona horaria (ISO 8601).
   */
  start_at: string;
  /**
   * Cambiar el recurso. Si se omite, se conserva.
   */
  resource_id?: string | null;
}

export interface ReservationIn {
  service_id: string;
  contact_id: string;
  /**
   * Inicio con zona horaria (ISO 8601).
   */
  start_at: string;
  party_size?: number | null;
  resource_id?: string | null;
  customer_name?: string | null;
  customer_notes?: string | null;
  /**
   * Por defecto, el estado inicial configurado por la empresa en Reservas.
   */
  status?: "pending" | "confirmed" | null;
}

export interface ReservationOut {
  id: string;
  status: string;
  start_at: string;
  end_at: string | null;
  party_size: number | null;
  customer_name: string | null;
  customer_notes: string | null;
  service_id: string | null;
  contact_id: string;
  conversation_id: string | null;
  source: string;
  created_at: string;
  updated_at: string;
}

export interface ReservationPage {
  data: ReservationOut[];
  next_cursor: string | null;
}

export interface ReservationRule {
  allowed: boolean;
  enabled: boolean;
  checks: string[];
}

export interface ReservationSettings {
  configured: boolean;
  timezone?: string | null;
  weekly_hours?: Partial<Record<"mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun", ScheduleDay>> | null;
  closures?: Closure[] | null;
  next_offset?: number | null;
  create_status?: string | null;
  rules?: Record<string, ReservationRule> | null;
}

export interface ResourceItem {
  id: string;
  name: string;
  kind: string;
}

export interface RunItem {
  id: string;
  status: string;
  trigger_event: string;
  version_number: number | null;
  test: boolean;
  error_code: string | null;
  steps_total: number;
  steps_succeeded: number;
  steps_failed: number;
  created_at: string;
  started_at: string | null;
  finished_at: string | null;
}

export interface RunsPage {
  /**
   * Más recientes primero. No incluye datos de entrada ni salida.
   */
  items: RunItem[];
  next_cursor: string | null;
}

export interface ScheduleDay {
  enabled: boolean;
  ranges: ScheduleRange[];
}

export interface ScheduleRange {
  start: string;
  end: string;
}

export interface SendMessageIn {
  text: string;
}

export interface SentMessageOut {
  /**
   * null con claves de prueba: el mensaje no se envía.
   */
  id: string | null;
  conversation_id: string;
  channel: string;
  /**
   * sent | simulated
   */
  status: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string | null;
  duration_min: number;
  price: string | null;
  active: boolean;
  /**
   * Recursos que pueden prestar el servicio.
   */
  resources: ResourceItem[];
}

export interface ServicesList {
  timezone: string | null;
  items: ServiceItem[];
}

export interface SlotOut {
  start_at: string;
  start_local: string;
  end_local?: string | null;
}

export interface StageItem {
  id: string;
  name: string;
  kind: "open" | "won" | "lost";
  position: number;
}

export interface StageTotal {
  pipeline: string;
  stage: string;
  status: "open" | "won" | "lost";
  currency: string;
  count: number;
  value: string;
}

export interface StatsResult {
  available?: string[] | null;
  module?: string | null;
  start?: string | null;
  end?: string | null;
  metrics?: Metric[] | null;
}

export interface SupplierInvoice {
  id: string;
  supplier_name: string | null;
  /**
   * Solo los cuatro últimos caracteres del NIF.
   */
  supplier_tax_id_masked: string | null;
  document_number: string | null;
  document_date: string | null;
  due_date: string | null;
  currency: string;
  subtotal_amount: string | null;
  tax_amount: string | null;
  total_amount: string | null;
  status: string;
  review_required: boolean;
}

export interface TagsChangeIn {
  add?: string[];
  remove?: string[];
}

export interface TemplateItem {
  id: string;
  name: string;
  currency: string;
  is_default: boolean;
  valid_for_days: number;
  questions: TemplateQuestion[];
}

export interface TemplateQuestion {
  /**
   * Clave a usar en answers de quotes.create_draft.
   */
  key: string;
  label: string;
  /**
   * select | multiselect | boolean | integer | decimal | short_text | address | email | phone | date
   */
  type: string;
  required: boolean;
  help_text: string;
  options: QuestionOption[];
}

export interface TemplatesList {
  /**
   * Plantillas activas.
   */
  items: TemplateItem[];
}

export interface WorkflowRunIn {
  /**
   * Datos para el disparador «Ejecución manual».
   */
  input?: Record<string, unknown>;
}

export interface WorkflowRunOut {
  /**
   * null con claves de prueba: no se ejecuta nada.
   */
  run_id: string | null;
  status: string;
  replayed: boolean;
}
