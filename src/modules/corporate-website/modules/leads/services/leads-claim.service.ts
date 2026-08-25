import httpClient from "@global/providers/HttpProvider/http.service";
import type {
  BackendLeadClaim,
  LeadsClaimCreateRequest,
  LeadsClaimPageResponse,
} from "../types/leads-claim-api.types";

const LEADS_CLAIM_BASE = "leads-reclamos";

interface GetLeadsClaimParams {
  page: number;
  size: number;
  email?: string;
  fecha?: string;
}

export const getLeadsClaimPage = async (
  params: GetLeadsClaimParams,
): Promise<LeadsClaimPageResponse> => {
  const searchParams = new URLSearchParams();
  searchParams.set("page", String(params.page));
  searchParams.set("size", String(params.size));
  if (params.email && params.email.trim()) {
    searchParams.set("email", params.email.trim());
  }
  if (params.fecha) {
    searchParams.set("fecha", params.fecha);
  }

  const query = searchParams.toString();

  return httpClient<LeadsClaimPageResponse>(`${LEADS_CLAIM_BASE}?${query}`, {
    method: "get",
  });
};

export const getLeadClaimById = async (
  id: string | number,
): Promise<BackendLeadClaim> => {
  const response = await httpClient<any>(`${LEADS_CLAIM_BASE}/${id}`, {
    method: "get",
  });
  return (response?.data?.data ?? response?.data ?? response) as BackendLeadClaim;
};

export const createLeadClaim = async (
  body: LeadsClaimCreateRequest,
): Promise<BackendLeadClaim | null> => {
  const response = await httpClient<any>(LEADS_CLAIM_BASE, {
    method: "post",
    body,
  });
  return (response?.data?.data ?? response?.data ?? response ?? null) as BackendLeadClaim | null;
};

export const deleteLeadClaim = async (
  id: string | number,
): Promise<void> => {
  await httpClient<void>(`${LEADS_CLAIM_BASE}/${id}`, {
    method: "delete",
  });
};

export interface ExportLeadsClaimParams {
  email?: string;
  fecha?: string;
  ids?: number[];
}

export const exportLeadsClaimExcel = async (
  params?: ExportLeadsClaimParams,
): Promise<{ data: Blob; headers: Record<string, string> }> => {
  const body: Record<string, any> = {};

  if (params?.ids && params.ids.length > 0) body.ids = params.ids;
  if (params?.email?.trim()) body.email = params.email.trim();
  if (params?.fecha) body.fecha = params.fecha;

  return httpClient<{ data: Blob; headers: Record<string, string> }>(
    `${LEADS_CLAIM_BASE}/excel`,
    {
      method: "post",
      body,
      expectedType: "Blob",
    },
  );
};

