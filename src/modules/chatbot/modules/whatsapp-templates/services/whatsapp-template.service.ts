import httpClient from "@global/providers/HttpProvider/http.service";
import { httpClientMultipart } from "@global/providers/HttpProvider/httpMultipart.service";
import {
  ApiResponse,
  CampaignTemplateFieldResponse,
  TemplateCreateRequest,
  TemplateResponse,
} from "../interfaces/template.interface";

const BASE = "sab-crm/api/v1/whatsapp/templates";

export const createTemplate = (body: TemplateCreateRequest): Promise<ApiResponse<TemplateResponse>> =>
  httpClient(BASE, { method: "post", body });

export const listTemplates = (): Promise<ApiResponse<TemplateResponse[]>> =>
  httpClient(BASE, { method: "get" });

export const getTemplateStatus = (nombre: string): Promise<ApiResponse<TemplateResponse>> =>
  httpClient(`${BASE}/${nombre}`, { method: "get"});

export const deleteTemplate = (nombre: string): Promise<ApiResponse<void>> =>
  httpClient(`${BASE}/${nombre}`, { method: "delete"});

export const getCamposCliente = (): Promise<ApiResponse<CampaignTemplateFieldResponse[]>> =>
  httpClient(`${BASE}/campos-cliente`, { method: "get"});

export const sendTemplateTest = (
  nombre: string,
  telefono: string,
  bodyVars?: string[],
  mediaUrl?: string
): Promise<ApiResponse<void>> => {
  const cleanPhone = telefono.replace(/\D/g, '');
  const params = new URLSearchParams({ telefono: cleanPhone });
  if (mediaUrl) params.set('mediaUrl', mediaUrl);
  return httpClient(`${BASE}/${nombre}/test?${params}`, {
    method: "post",
    body: bodyVars && bodyVars.length > 0 ? bodyVars : undefined,
  });
};

export interface TemplateMediaUploadResponse {
  nombre: string;
  url: string;
  tamanoBytes: number;
  localUrl?: string;
}

export const uploadTemplateMedia = (file: File): Promise<ApiResponse<TemplateMediaUploadResponse>> => {
  const formData = new FormData();
  formData.append('file', file);
  return httpClientMultipart(`${BASE}/upload/media`, { method: 'post', body: formData });
};
