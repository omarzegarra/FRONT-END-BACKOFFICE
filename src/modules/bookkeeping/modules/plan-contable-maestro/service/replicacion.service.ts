import httpClient from "@global/providers/HttpProvider/http.service";
import { IHistorialReplicacion, IProgresoReplicacion, IProgresoReplicacionMasiva, IReplicacionesResponse, IReplicacionMasivaDetalleResponse, IReplicacionMasivaPayload, IReplicacionMasivaResponse, IReplicacionResponse, IUltimaReplicacion, ReplicacionResponse } from "../interface/replicacion.interface";

const BASE_URL = '/plan-contable-maestro-st';

export const iniciarReplicacion = (
  idCuentaMaestra: number
): Promise<ReplicacionResponse<IReplicacionResponse>> => {
  return httpClient(`${BASE_URL}/cuentas-maestras/${idCuentaMaestra}/replicar`, { method: 'post' });
};

export const getProgresoReplicacion = (
  idEjecucion: number
): Promise<ReplicacionResponse<IProgresoReplicacion>> => {
  return httpClient(`${BASE_URL}/replicaciones/${idEjecucion}`, { method: 'get' });
};

export const getUltimaReplicacion = (
  idCuentaMaestra: number
): Promise<ReplicacionResponse<IUltimaReplicacion | null>> => {
  return httpClient(`${BASE_URL}/cuentas-maestras/${idCuentaMaestra}/replicacion/ultima`, { method: 'get' });
}

export const getHistorialReplicaciones = (
  idCuentaMaestra: number
): Promise<ReplicacionResponse<IHistorialReplicacion[]>> => {
  return httpClient(`${BASE_URL}/cuentas-maestras/${idCuentaMaestra}/replicaciones`, { method: 'get' });
}

export const getDetalleReplicacion = (
  idEjecucion: number,
  params = { page: 0, size: 20 }
): Promise<ReplicacionResponse<any>> => {
  const query = new URLSearchParams({
    page: String(params.page),
    size: String(params.size),
  }).toString();

  return httpClient(`${BASE_URL}/replicaciones/${idEjecucion}/detalle?${query}`, {
    method: "get",
  });
};

export const getErroresReplicacion = (
  idEjecucion: number
): Promise<ReplicacionResponse<any[]>> => {
  return httpClient(`${BASE_URL}/replicaciones/${idEjecucion}/errores`, {
    method: "get",
  });
};

export const descargarReporteReplicacion = async (idEjecucion: number) => {
  const response = await httpClient<any>(
    `${BASE_URL}/replicaciones/${idEjecucion}/reporte`,
    {
      method: "get",
      config: { responseType: "blob" },
      expectedType: "Blob",
    }
  );

  const blob = new Blob([response.data], {
    type:
      response.headers?.["content-type"] ??
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = `reporte-replicacion-${idEjecucion}.xlsx`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(url);
};

export const getReplicaciones = (
  idCuentaMaestra: number,
  params?: { page?: number; size?: number }
): Promise<ReplicacionResponse<IReplicacionesResponse>> => {
  const query = new URLSearchParams(
    Object.entries(params || {})
      .filter(([_, v]) => v !== undefined)
      .map(([k, v]) => [k, String(v)])
  ).toString();

  const url = query 
    ? `${BASE_URL}/${idCuentaMaestra}/replicaciones?${query}`
    : `${BASE_URL}/${idCuentaMaestra}/replicaciones`;

  return httpClient(url, { method: 'get' });
};

export const getUltimaReplicacionCuentaMaestra = (
  idCuentaMaestra: number
): Promise<ReplicacionResponse<any>> => {
  return httpClient(`${BASE_URL}/cuentas-maestras/${idCuentaMaestra}/replicacion/ultima`, { method: "get" });
};

export const getHistorialReplicacionesCuentaMaestra = (
  idCuentaMaestra: number
): Promise<ReplicacionResponse<any[]>> => {
  return httpClient(`${BASE_URL}/cuentas-maestras/${idCuentaMaestra}/replicaciones`, { method: "get" });
};

export const getProgresoReplicacionById = (
  idEjecucion: number
): Promise<ReplicacionResponse<any>> => {
  return httpClient(`/plan-contable-maestro-st/replicaciones/${idEjecucion}`, { method: "get" });
};

export const getDetalleUltimaReplicacion = (
  idCuentaMaestra: number
): Promise<ReplicacionResponse<any[]>> => {
  return httpClient(`${BASE_URL}/${idCuentaMaestra}/replicacion/ultima/detalle`, { method: "get" });
};

export const getErroresUltimaReplicacion = (
  idCuentaMaestra: number
): Promise<ReplicacionResponse<any[]>> => {
  return httpClient(`${BASE_URL}/${idCuentaMaestra}/replicacion/ultima/errores`, { method: "get" });
};

export const iniciarReplicacionMasiva = (
  body: IReplicacionMasivaPayload
): Promise<ReplicacionResponse<IReplicacionMasivaResponse>> => {
  return httpClient(`${BASE_URL}/cuentas-maestras/replicar/masivo`, {
    method: "post",
    body,
  });
};

export const getProgresoReplicacionMasiva = (
  idLote: number
): Promise<ReplicacionResponse<IProgresoReplicacionMasiva>> => {
  return httpClient(`${BASE_URL}/replicaciones/masivas/${idLote}`, {
    method: "get",
  });
};

export const getDetalleReplicacionMasiva = (
  idLote: number,
  params: { page?: number; size?: number; estado?: string } = { page: 0, size: 100 }
): Promise<ReplicacionResponse<IReplicacionMasivaDetalleResponse>> => {
  const urlParams = new URLSearchParams({
    page: String(params.page ?? 0),
    size: String(params.size ?? 100),
  });
  if (params.estado) urlParams.set("estado", params.estado);

  return httpClient(`${BASE_URL}/replicaciones/masivas/${idLote}/detalle?${urlParams.toString()}`, {
    method: "get",
  });
};