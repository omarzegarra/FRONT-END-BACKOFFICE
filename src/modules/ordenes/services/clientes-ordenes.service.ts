import httpClient from '@global/providers/HttpProvider/http.service';

const BASE_URL = process.env.NEXT_PUBLIC_ORDENES_API_URL;

export interface IClienteOrden {
  id: number;
  codigo: string;
  nombre: string;
}

export const buscarClientesOrdenes = (
  texto: string
): Promise<{ status: string; message: string; data: IClienteOrden[] }> =>
  httpClient(`ordenes/clientes?texto=${encodeURIComponent(texto)}`, {
    method: 'get',
    baseURL: BASE_URL,
  });
