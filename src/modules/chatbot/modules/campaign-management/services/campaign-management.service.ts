import httpClient from "@global/providers/HttpProvider/http.service";
import {
  ApiResponse,
  CampaignClientAddRequest,
  CampaignClientResponse,
  CampaignCreateRequest,
  CampaignResponse,
  CampaignSendResultResponse,
  CampaignUpdateRequest,
  PageResponse,
  PdfUploadResponse,
} from "../interfaces/campaign.interface";

const BASE = "sab-crm/api/v1/campaigns";

export const getCampaigns = (page: number, size: number): Promise<ApiResponse<PageResponse<CampaignResponse>>> =>
  httpClient(`${BASE}?page=${page}&size=${size}`, { method: "get" });

export const getCampaignById = (id: number): Promise<ApiResponse<CampaignResponse>> =>
  httpClient(`${BASE}/${id}`, { method: "get" });

const MULTIPART_CONFIG = {
  transformRequest: [(data: unknown, headers: any) => {
    if (headers) delete headers["Content-Type"];
    return data;
  }],
};

export const createCampaign = (body: CampaignCreateRequest, pdf?: File): Promise<ApiResponse<CampaignResponse>> => {
  const formData = new FormData();
  formData.append("data", new Blob([JSON.stringify(body)], { type: "application/json" }));
  if (pdf) formData.append("pdf", pdf);
  return httpClient(BASE, { method: "post", body: formData, config: MULTIPART_CONFIG });
};

export const uploadCampaignPdf = (file: File): Promise<ApiResponse<PdfUploadResponse>> => {
  const formData = new FormData();
  formData.append("file", file);
  return httpClient(`${BASE}/upload/pdf`, { method: "post", body: formData, config: MULTIPART_CONFIG });
};

export const updateCampaign = (id: number, body: CampaignUpdateRequest): Promise<ApiResponse<CampaignResponse>> =>
  httpClient(`${BASE}/${id}`, { method: "put", body });

export const cancelCampaign = (id: number): Promise<ApiResponse<CampaignResponse>> =>
  httpClient(`${BASE}/${id}`, { method: "delete" });

export const sendCampaign = (id: number): Promise<ApiResponse<CampaignSendResultResponse>> =>
  httpClient(`${BASE}/${id}/send`, { method: "post" });

export const getCampaignClients = (id: number, page: number, size: number): Promise<ApiResponse<PageResponse<CampaignClientResponse>>> =>
  httpClient(`${BASE}/${id}/clients?page=${page}&size=${size}`, { method: "get" });

export const addCampaignClients = (id: number, body: CampaignClientAddRequest[]): Promise<ApiResponse<CampaignClientResponse[]>> =>
  httpClient(`${BASE}/${id}/clients`, { method: "post", body });

export const removeCampaignClient = (id: number, clienteId: number): Promise<ApiResponse<void>> =>
  httpClient(`${BASE}/${id}/clients/${clienteId}`, { method: "delete" });

export const sendTestCampaign = (id: number, telefono: string, vars?: string[]): Promise<ApiResponse<CampaignSendResultResponse>> => {
  const cleanPhone = telefono.replace(/\D/g, '');
  return httpClient(`${BASE}/${id}/test?telefono=${cleanPhone}`, {
    method: "post",
    ...(vars && vars.length > 0 ? { body: vars } : {}),
  });
};

export const checkTemplateInUse = (templateNombre: string): Promise<ApiResponse<boolean>> =>
  httpClient(`${BASE}/template-in-use?templateNombre=${encodeURIComponent(templateNombre)}`, { method: "get" });
