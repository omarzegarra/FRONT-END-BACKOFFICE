import httpClient from '@global/providers/HttpProvider/http.service';
import { IBusquedaOrdenesRequest } from '../interfaces/request/ordenes.interface';
import { IOrdenesResponse } from '../interfaces/response/ordenes.interface';

const BASE_URL = process.env.NEXT_PUBLIC_ORDENES_API_URL;

export const buscarOrdenes = (
  body: IBusquedaOrdenesRequest,
  page: number = 0,
  size: number = 20
): Promise<IOrdenesResponse> =>
  httpClient('ordenes/mantenimiento/buscar', {
    method: 'post',
    body: { ...body, page, size },
    baseURL: BASE_URL,
  });
