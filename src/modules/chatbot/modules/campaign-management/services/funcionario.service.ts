import httpClient from '@global/providers/HttpProvider/http.service';
import {
  ApiResponse,
  EmpleadoCatalogoResponse,
  FuncionarioCreateRequest,
  FuncionarioResponse,
  FuncionarioUpdateRequest,
  PageResponse,
} from '../interfaces/campaign.interface';

const BASE = 'sab-crm/api/v1/funcionarios';

export const getFuncionarios = (
  page = 0,
  size = 200,
  estado?: string,
): Promise<ApiResponse<PageResponse<FuncionarioResponse>>> => {
  const params = new URLSearchParams({ page: String(page), size: String(size) });
  if (estado) params.append('estado', estado);
  return httpClient(`${BASE}?${params}`, { method: 'get' });
};

export const createFuncionario = (
  body: FuncionarioCreateRequest,
): Promise<ApiResponse<FuncionarioResponse>> =>
  httpClient(BASE, { method: 'post', body });

export const updateFuncionario = (
  id: number,
  body: FuncionarioUpdateRequest,
): Promise<ApiResponse<FuncionarioResponse>> =>
  httpClient(`${BASE}/${id}`, { method: 'put', body });

export const deleteFuncionario = (id: number): Promise<ApiResponse<void>> =>
  httpClient(`${BASE}/${id}`, { method: 'delete' });

export const getCatalogoEmpleados = (): Promise<ApiResponse<EmpleadoCatalogoResponse[]>> =>
  httpClient(`${BASE}/catalogo`, { method: 'get' });
