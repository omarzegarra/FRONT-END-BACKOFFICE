import httpClient from '@global/providers/HttpProvider/http.service';
import { FuenteCambioTitularidad, HistorialCambioTitularidad } from '../interfaces/cambio-titularidad.interface';

//const BASE_URL = 'http://localhost:9104/';
const BASE_URL = '';

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
}

export const listarFuenteCambioTitularidad = (
  page: number,
  size: number,
  fecha: string,
  isin?: string,
  numRegistro?: number,
): Promise<PageResponse<FuenteCambioTitularidad>> => {
  return httpClient<PageResponse<FuenteCambioTitularidad>>('cavali-client/cambio-titularidad', {
    method: 'get',
    params: {
      page,
      size,
      fecha,
      ...(isin ? { isin } : {}),
      ...(numRegistro ? { numRegistro } : {}),
    },
    baseURL: BASE_URL,
  });
};

export const ejecutarCambioTitularidad = (numRegistros: number[]): Promise<unknown> => {
  return httpClient('cavali-client/cambio-titularidad', {
    method: 'post',
    body: numRegistros,
    baseURL: BASE_URL,
  });
};

export const obtenerRespuestaCambioTitularidad = (idCambioTitularidad: number): Promise<string> => {
  return httpClient<string>(`cavali-client/cambio-titularidad/${idCambioTitularidad}/respuesta`, {
    method: 'get',
    baseURL: BASE_URL,
  });
};

export const obtenerHistorialCambioTitularidad = (nreg10: number): Promise<HistorialCambioTitularidad[]> => {
  return httpClient<HistorialCambioTitularidad[]>(`cavali-client/cambio-titularidad/${nreg10}/historial`, {
    method: 'get',
    baseURL: BASE_URL,
  });
};

export const buscarCambioTitularidadPorRegistros = (nregistros: number[]): Promise<FuenteCambioTitularidad[]> => {
  return httpClient<FuenteCambioTitularidad[]>('cavali-client/cambio-titularidad/buscar', {
    method: 'post',
    body: nregistros,
    baseURL: BASE_URL,
  });
};
