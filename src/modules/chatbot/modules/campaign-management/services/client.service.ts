import httpClient from "@global/providers/HttpProvider/http.service";
import {
  ApiResponse,
  ClientCreateRequest,
  ClientResponse,
  ClientUpdateRequest,
  PageResponse,
} from "../interfaces/campaign.interface";

const BASE = "sab-crm/api/v1/clients";

export interface ClientFilters {
  recibirChatbot?: boolean;
  q?: string;
  origen?: string;
  contactado?: boolean;
  fechaDesde?: string;
  fechaHasta?: string;
}

export const getClients = (
  page: number,
  size: number,
  filters?: ClientFilters
): Promise<ApiResponse<PageResponse<ClientResponse>>> => {
  const params = new URLSearchParams({ page: String(page), size: String(size) });

  if (filters?.recibirChatbot !== undefined) params.append("recibirChatbot", String(filters.recibirChatbot));
  if (filters?.origen)    params.append("origen",    filters.origen);
  if (filters?.contactado !== undefined) params.append("contactado", String(filters.contactado));
  if (filters?.fechaDesde) params.append("fechaDesde", filters.fechaDesde);
  if (filters?.fechaHasta) params.append("fechaHasta", filters.fechaHasta);

  if (filters?.q?.trim()) {
    params.append("q", filters.q.trim());
    return httpClient(`${BASE}/search?${params}`, { method: "get" });
  }

  return httpClient(`${BASE}?${params}`, { method: "get" });
};

export const createClient = (
  body: ClientCreateRequest
): Promise<ApiResponse<ClientResponse>> =>
  httpClient(BASE, { method: "post", body });

export const updateClient = (
  id: number,
  body: ClientUpdateRequest
): Promise<ApiResponse<ClientResponse>> =>
  httpClient(`${BASE}/${id}`, { method: "put", body });

export const deleteClient = (id: number): Promise<ApiResponse<void>> =>
  httpClient(`${BASE}/${id}`, { method: "delete" });

export const toggleClientChatbot = (
  id: number,
  habilitado: boolean
): Promise<ApiResponse<ClientResponse>> =>
  httpClient(`${BASE}/${id}/chatbot?habilitado=${habilitado}`, {
    method: "put"
  });
