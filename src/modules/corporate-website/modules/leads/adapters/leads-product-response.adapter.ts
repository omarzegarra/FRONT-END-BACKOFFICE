import type { Lead } from "../interfaces/Leads";
import type { BackendLeadProduct } from "../types/leads-product-api.types";

interface MappedLeadsProductResult {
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

function mapBackendLeadProductToLead(
  backend: Partial<BackendLeadProduct>,
): Lead {
  const fecha = backend.fechaEnvio ?? backend.fecha ?? backend.fechaRegistro;
  const date = formatEpochToDate(fecha);
  const time = backend.hora ?? backend.horaRegistro ?? formatEpochToTime(fecha);

  return {
    id: String(backend.id ?? ""),
    name: backend.nombre ?? "",
    email: backend.email ?? "",
    phone: backend.telefono ?? "",
    company: backend.companyName ?? backend.empresa ?? "",
    fondoInversion: backend.fondoInversion ?? "",
    date,
    time,
    tabId: "leads-product",
    product: backend.productoInteres ?? backend.producto ?? "",
  };
}

export const mapLeadsProductPageToLeads = (
  rawResponse: unknown,
): MappedLeadsProductResult => {
  const anyResp = (rawResponse ?? {}) as any;
  const data = anyResp.data ?? anyResp;

  const items: BackendLeadProduct[] | undefined =
    data.items ?? data.content ?? (Array.isArray(data) ? data : undefined);

  if (!items || !Array.isArray(items)) {
    return {
      leads: [],
      totalElements: 0,
      totalPages: 1,
    };
  }

  const leads = items.map((item) => mapBackendLeadProductToLead(item));

  const totalElements =
    data.total ?? data.totalElements ?? data.totalItems ?? leads.length;
  const totalPages = data.totalPages ?? 1;

  return {
    leads,
    totalElements,
    totalPages,
  };
};

export const mapLeadProductToLead = (rawResponse: unknown): Lead | null => {
  const anyResp = (rawResponse ?? {}) as any;
  const item = (anyResp.data ?? anyResp) as Partial<BackendLeadProduct>;
  if (!item || !item.id) return null;
  return mapBackendLeadProductToLead(item);
};
