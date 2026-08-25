import type { Lead } from "../interfaces/Leads";
import type { BackendLeadClaim } from "../types/leads-claim-api.types";

interface MappedLeadsClaimResult {
  leads: Lead[];
  totalElements: number;
  totalPages: number;
}

function formatEpochToDate(value?: number | string | null): string {
  if (value == null) return "";
  const num = typeof value === "string" ? Number(value) : Number(value);
  if (!Number.isFinite(num)) return "";
  const ms = num > 1e12 ? num : num * 1000;
  const date = new Date(ms);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("es-PE");
}

function formatEpochToTime(value?: number | string | null): string {
  if (value == null) return "";
  const num = typeof value === "string" ? Number(value) : Number(value);
  if (!Number.isFinite(num)) return "";
  const ms = num > 1e12 ? num : num * 1000;
  const date = new Date(ms);
  if (Number.isNaN(date.getTime())) return "";
  const h = date.getHours();
  const m = date.getMinutes();
  const ampm = h >= 12 ? "p.m." : "a.m.";
  const h12 = h % 12 || 12;
  return `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${ampm}`;
}

function mapBackendLeadClaimToLead(backend: Partial<BackendLeadClaim>): Lead {
  const consumer = backend.identificacionConsumidorReclamante;
  const contractedItem = backend.identificacionBienContratado;
  const claimDetailGroup = backend.detalleReclamacionPedidoConsumidor;
  const notifyGroup = backend.notificacionResultadoReclamo;
  const termsGroup = backend.terminosCondiciones;

  const consumerName = (consumer?.nombre ?? backend.nombre ?? "").trim();
  const consumerLastName = (consumer?.apellido ?? "").trim();
  const fullName = `${consumerName} ${consumerLastName}`.trim();

  const fecha = backend.fechaEnvio ?? backend.fecha ?? backend.fechaRegistro;
  const date = formatEpochToDate(fecha);
  const time = backend.hora ?? backend.horaRegistro ?? formatEpochToTime(fecha);

  const claimType = claimDetailGroup?.nombre ?? backend.tipo ?? "";
  const contractedItemName = contractedItem?.nombre ?? "";
  const inferredIsProject = /proyecto/i.test(contractedItemName);
  const inferredIsClaim = claimType
    ? !/queja/i.test(claimType)
    : false;

  return {
    id: String(backend.id ?? ""),
    name: fullName || consumerName || backend.nombre || "",
    email: consumer?.correo ?? backend.email ?? "",
    phone: consumer?.telefono ?? backend.telefono ?? "",
    company:
      consumer?.empresa ?? backend.companyName ?? backend.empresa ?? "",
    date,
    time,
    tabId: "leads-claim",
    claimType,
    message: backend.mensaje ?? claimDetailGroup?.detalle ?? "",
    documentNumber: consumer?.dni ?? backend.documento ?? "",
    province: consumer?.provincia ?? backend.provincia ?? "",
    department: consumer?.departamento ?? backend.departamento ?? "",
    address: consumer?.direccion ?? backend.direccion ?? "",
    tutorName: consumer?.nombreTutor ?? backend.nombreTutor ?? "",
    tutorDni: consumer?.dniTutor ?? backend.dniTutor ?? "",
    isProject: backend.proyecto ?? inferredIsProject,
    itemDetail: contractedItem?.detalle ?? backend.detalleBien ?? "",
    isClaim: backend.reclamo ?? inferredIsClaim,
    claimDetail:
      claimDetailGroup?.detalle ?? backend.detalleReclamacion ?? "",
    consumerRequest:
      claimDetailGroup?.pedido ?? backend.pedidoConsumidor ?? "",
    shouldNotify: notifyGroup?.notificar ?? backend.notificar ?? false,
    acceptedPolicies:
      termsGroup?.proteccionDatosPersonales ?? backend.aceptaPoliticas ?? false,
    acceptedConsent:
      termsGroup?.consentimientoTratamientoDatos ??
      backend.aceptaConsentimiento ??
      false,
  } as any;
}

export const mapLeadsClaimPageToLeads = (
  rawResponse: unknown,
): MappedLeadsClaimResult => {
  const anyResp = (rawResponse ?? {}) as any;
  const data = anyResp.data ?? anyResp;

  const items: BackendLeadClaim[] | undefined =
    data.items ?? data.content ?? (Array.isArray(data) ? data : undefined);

  if (!items || !Array.isArray(items)) {
    return {
      leads: [],
      totalElements: 0,
      totalPages: 1,
    };
  }

  const leads = items.map((item) => mapBackendLeadClaimToLead(item));

  const totalElements =
    data.total ?? data.totalElements ?? data.totalItems ?? leads.length;
  const totalPages = data.totalPages ?? 1;

  return {
    leads,
    totalElements,
    totalPages,
  };
};

export const mapLeadClaimToLead = (rawResponse: unknown): Lead | null => {
  const anyResp = (rawResponse ?? {}) as any;
  const item = (anyResp?.data?.data ?? anyResp?.data ?? anyResp) as Partial<BackendLeadClaim>;
  if (!item || !item.id) return null;
  return mapBackendLeadClaimToLead(item);
};
