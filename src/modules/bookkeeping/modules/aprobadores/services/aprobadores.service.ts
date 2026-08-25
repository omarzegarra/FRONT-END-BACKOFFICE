import httpClient from "@global/providers/HttpProvider/http.service";
import { ActualizarAprobadoresRequest, AprobadoresResponse } from '../interfaces/aprobadores.interface';

export const getAprobadores = async (): Promise<AprobadoresResponse> => {
  return httpClient<AprobadoresResponse>('st-provisiones/api/aprobadores', {
    method: "get"
  });
};

export const updateAprobadores = async (
  payload: ActualizarAprobadoresRequest
): Promise<void> => {
  await httpClient<void>('st-provisiones/api/aprobadores', {
    method: 'put',
    body: payload,
  });
};