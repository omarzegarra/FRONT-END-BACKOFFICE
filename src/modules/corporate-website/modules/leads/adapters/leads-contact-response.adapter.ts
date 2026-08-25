import type { Lead } from "../interfaces/Leads";
import type { BackendLeadContact } from "../types/leads-contact-api.types";

interface MappedLeadsContactResult {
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

function mapBackendLeadContactToLead(
  backend: Partial<BackendLeadContact>,
): Lead {
  const nombre = (backend.nombre ?? "").trim();
  const apellido = (backend.apellido ?? "").trim();
  const name = apellido ? `${nombre} ${apellido}`.trim() : nombre;

  return {
    id: String(backend.id ?? ""),
    name,
    email: backend.email ?? "",
    phone: backend.celular ?? backend.telefono ?? "",
    company: backend.empresa ?? "",
    date: formatEpochToDate(backend.fecha),
    time: formatEpochToTime(backend.fecha),
    tabId: "leads-contact",
  };
}

export const mapLeadsContactPageToLeads = (
  rawResponse: unknown,
): MappedLeadsContactResult => {
  const anyResp = (rawResponse ?? {}) as Record<string, unknown>;
  const data = (anyResp.data ?? anyResp) as {
    items?: unknown[];
    total?: number;
    totalPages?: number;
  };
  const rawItems = data?.items ?? (Array.isArray(data) ? data : undefined);
  const items = Array.isArray(rawItems)
    ? (rawItems as BackendLeadContact[])
    : undefined;

  if (!items || !Array.isArray(items)) {
    return {
      leads: [],
      totalElements: 0,
      totalPages: 1,
    };
  }

  const leads = items.map((item) =>
    mapBackendLeadContactToLead(item as Partial<BackendLeadContact>),
  );

  const totalElements = data.total ?? leads.length;
  const totalPages = data.totalPages ?? 1;

  return {
    leads,
    totalElements,
    totalPages,
  };
};

export const mapLeadContactToLead = (rawResponse: unknown): Lead | null => {
  const anyResp = (rawResponse ?? {}) as Record<string, unknown>;
  const item = (anyResp.data ?? anyResp) as Partial<BackendLeadContact>;
  if (!item || !item.id) return null;
  return mapBackendLeadContactToLead(item);
};
