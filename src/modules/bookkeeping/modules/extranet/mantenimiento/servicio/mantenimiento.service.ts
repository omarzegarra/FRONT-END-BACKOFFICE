import httpClient from "@global/providers/HttpProvider/http.service";
import { Categoria, TipoDocumentoResponse, TipoPago } from "../interfaces/mantenimiento.interface";

export const getTiposDocumento = async (): Promise<TipoDocumentoResponse[]> => {
  const res = await httpClient<{ status: boolean; data: TipoDocumentoResponse[] }>(
    "st-backoffice/extranet/tipos-documento",
    {
      method: "get"
    }
  );

  return res.data;
};

export const getTiposPago = async (): Promise<TipoPago[]> => {
  const res = await httpClient<{ status: boolean; data: TipoPago[] }>(
    "st-backoffice/extranet/tipos-pago",
    {
      method: "get"
    }
  );

  return res.data;
};

export const getCategorias = async (
  tipoPagoId: number
): Promise<Categoria[]> => {
  const res = await httpClient<{ status: boolean; data: any[] }>(
    `st-backoffice/extranet/categorias?tipoPagoId=${tipoPagoId}`,
    {
      method: "get"
    }
  );

  return res.data.map((c) => ({
    id: c.id,
    nombre: c.nombre,
    tipoPagoId: c.tipoPagoId,
  }));
};

export const getCategoriasPaginado = async (params: {
  tipoPagoId: number;
  nombre?: string;
  estado?: boolean | null;
  page: number;
  size: number;
}) => {
  const query = new URLSearchParams();

  query.append("tipoPagoId", String(params.tipoPagoId));
  query.append("page", String(params.page));
  query.append("size", String(params.size));

  if (params.nombre) query.append("nombre", params.nombre);
  if (params.estado !== null && params.estado !== undefined) {
    query.append("estado", String(params.estado));
  }

  const res = await httpClient<{
    status: boolean;
    data: any;
  }>(`st-backoffice/extranet/categorias/paginado?${query.toString()}`, {
    method: "get"
  });

  return res.data;
};

export const crearCategoria = async (payload: {
  tipoPagoId: number;
  nombre: string;
  username: string;
}) => {
  return await httpClient(
    "st-backoffice/extranet/categorias",
    {
      method: "post",
      body: payload
    }
  );
};

export const desactivarCategoria = async (id: number, username: string) => {
  return await httpClient(
    `st-backoffice/extranet/categorias/${id}/desactivar?username=${username}`,
    {
      method: "put"
    }
  );
};

export const actualizarCategoria = async (
  id: number,
  payload: {
    nombre: string;
    userName: string;
    estado: boolean;
  }
) => {
  return await httpClient(
    `st-backoffice/extranet/categorias/${id}`,
    {
      method: "put",
      body: payload
    }
  );
};

export const getEntidadesPaginado = async (params: {
  tipoPagoId?: number;
  categoriaId?: number;
  tipoDocumento?: string;
  numeroDocumento?: string;
  nombre?: string;
  estado?: boolean | null;
  page: number;
  size: number;
}) => {
  const query = new URLSearchParams();

  if (params.tipoPagoId) query.append("tipoPagoId", String(params.tipoPagoId));
  if (params.categoriaId) query.append("categoriaId", String(params.categoriaId));
  if (params.tipoDocumento) query.append("tipoDocumento", params.tipoDocumento);
  if (params.numeroDocumento) query.append("numeroDocumento", params.numeroDocumento);
  if (params.nombre) query.append("nombre", params.nombre);
  if (params.estado !== null && params.estado !== undefined) {
    query.append("estado", String(params.estado));
  }

  query.append("page", String(params.page));
  query.append("size", String(params.size));

  const res = await httpClient<{
    status: boolean;
    data: any;
  }>(`st-backoffice/extranet/entidades-pago?${query.toString()}`, {
    method: "get"
  });

  return res.data;
};

export const crearEntidad = async (payload: {
  tipoPagoId: number;
  categoriaId?: number | null;
  tipoDocumento: string;
  numeroDocumento: string;
  nombreRazonSocial: string;
  username: string;
  codigoBanco?: number | null;
  nroCuenta?: string | null;
}) => {
  return await httpClient(
    "st-backoffice/extranet/entidades-pago",
    {
      method: "post",
      body: payload
    }
  );
};

export const getEntidadById = async (id: number) => {
  const res = await httpClient<{
    status: boolean;
    data: any;
  }>(`st-backoffice/extranet/entidades-pago/${id}`, {
    method: "get"
  });

  return res.data;
};

export const actualizarEntidad = async (
  id: number,
  payload: {
    tipoPagoId: number;
    categoriaId: number | null;
    tipoDocumento: string;
    numeroDocumento: string;
    nombreRazonSocial: string;
    estado: boolean;
    username: string;
    codigoBanco?: number | null;
    nroCuenta?: string | null;
  }
) => {
  return await httpClient(
    `st-backoffice/extranet/entidades-pago/${id}`,
    {
      method: "put",
      body: payload
    }
  );
};

export const desactivarEntidad = async (id: number, username: string) => {
  return await httpClient(
    `st-backoffice/extranet/entidades-pago/${id}/desactivar?username=${username}`,
    {
      method: "put"
    }
  );
};

export const getBancos = async () => {
  const res = await httpClient<{
    status: boolean;
    data: { id: number; nombre: string; codigo: string }[];
  }>("st-backoffice/extranet/bancos", {
    method: "get"
  });

  return res.data;
};