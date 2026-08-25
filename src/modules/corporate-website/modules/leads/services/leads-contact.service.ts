import httpClient from "@global/providers/HttpProvider/http.service";
import type {
  BackendLeadContact,
  LeadsContactCreateRequest,
  LeadsContactPageResponse,
} from "../types/leads-contact-api.types";

const LEADS_CONTACT_BASE = "leads-contacto";

interface GetLeadsContactParams {
  page: number;
  size: number;
  nombre?: string;
  empresa?: string;
}

export const getLeadsContactPage = async (
  params: GetLeadsContactParams,
): Promise<LeadsContactPageResponse> => {
  const searchParams = new URLSearchParams();
  searchParams.set("page", String(params.page));
  searchParams.set("size", String(params.size));
  if (params.nombre?.trim()) {
    searchParams.set("nombre", params.nombre.trim());
  }
  if (params.empresa && params.empresa !== "all") {
    searchParams.set("empresa", params.empresa);
  }

  const query = searchParams.toString();

  return httpClient<LeadsContactPageResponse>(
    `${LEADS_CONTACT_BASE}?${query}`,
    { method: "get" },
  );
};

export const getLeadContactById = async (
  id: string | number,
): Promise<BackendLeadContact> => {
  return httpClient<BackendLeadContact>(`${LEADS_CONTACT_BASE}/${id}`, {
    method: "get",
  });
};

export const createLeadContact = async (
  body: LeadsContactCreateRequest,
): Promise<void> => {
  await httpClient<void>(LEADS_CONTACT_BASE, {
    method: "post",
    body,
  });
};

export const deleteLeadContact = async (id: string | number): Promise<void> => {
  await httpClient<void>(`${LEADS_CONTACT_BASE}/${id}`, {
    method: "delete",
  });
};

export interface ExportLeadsContactParams {
  nombre?: string;
  empresa?: string;
  ids?: number[];
}

export const exportLeadsContactExcel = async (
  params?: ExportLeadsContactParams,
): Promise<{ data: Blob; headers: Record<string, string> }> => {
  const body: Record<string, any> = {};

  if (params?.ids && params.ids.length > 0) body.ids = params.ids;
  if (params?.nombre?.trim()) body.nombre = params.nombre.trim();
  if (params?.empresa && params.empresa !== "all") body.empresa = params.empresa;

  return httpClient<{ data: Blob; headers: Record<string, string> }>(
    `${LEADS_CONTACT_BASE}/excel`,
    {
      method: "post",
      body,
      expectedType: "Blob",
    },
  );
};

