import httpClient from "@global/providers/HttpProvider/http.service";
import type {
  BackendLeadProduct,
  LeadsProductCreateRequest,
} from "../types/leads-product-api.types";

const LEADS_PRODUCT_BASE = "leads-producto";

interface GetLeadsProductParams {
  page: number;
  size: number;
  nombre?: string;
  companyName?: string;
}

export const getLeadsProductPage = async (
  params: GetLeadsProductParams,
): Promise<unknown> => {
  const searchParams = new URLSearchParams();
  searchParams.set("page", String(params.page));
  searchParams.set("size", String(params.size));
  if (params.nombre?.trim()) {
    searchParams.set("nombre", params.nombre.trim());
  }
  if (params.companyName && params.companyName !== "all") {
    searchParams.set("companyName", params.companyName);
  }

  const query = searchParams.toString();

  return httpClient<unknown>(`${LEADS_PRODUCT_BASE}?${query}`, {
    method: "get",
  });
};

export const getLeadProductById = async (
  id: string | number,
): Promise<BackendLeadProduct> => {
  return httpClient<BackendLeadProduct>(`${LEADS_PRODUCT_BASE}/${id}`, {
    method: "get",
  });
};

export const createLeadProduct = async (
  body: LeadsProductCreateRequest,
): Promise<void> => {
  await httpClient<void>(LEADS_PRODUCT_BASE, {
    method: "post",
    body,
  });
};

export const deleteLeadProduct = async (id: string | number): Promise<void> => {
  await httpClient<void>(`${LEADS_PRODUCT_BASE}/${id}`, {
    method: "delete",
  });
};

export interface ExportLeadsProductParams {
  nombre?: string;
  companyName?: string;
  ids?: number[];
}

export const exportLeadsProductExcel = async (
  params?: ExportLeadsProductParams,
): Promise<{ data: Blob; headers: Record<string, string> }> => {
  const body: Record<string, any> = {};

  if (params?.ids && params.ids.length > 0) body.ids = params.ids;
  if (params?.nombre?.trim()) body.nombre = params.nombre.trim();
  if (params?.companyName && params.companyName !== "all") body.companyName = params.companyName;

  return httpClient<{ data: Blob; headers: Record<string, string> }>(
    `${LEADS_PRODUCT_BASE}/excel`,
    {
      method: "post",
      body,
      expectedType: "Blob",
    },
  );
};
