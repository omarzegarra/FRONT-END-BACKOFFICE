import { DecisionPayload, GetPendientesParams, IPendientesResponse, IProgresoResponse, IResumenResponse, ITareaResponse, SyncResponse } from "../interface/sincronizacion.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

const BASE_URL = "/plan-contable-maestro-st/sincronizacion";

const buildQuery = (params: Record<string, any>) => {
  const query = new URLSearchParams(
    Object.entries(params)
      .filter(([_, value]) => value !== undefined && value !== "")
      .map(([key, value]) => [key, String(value)])
  ).toString();

  return query ? `?${query}` : "";
};

export const iniciarExtraccion = (): Promise<SyncResponse<ITareaResponse>> => {
  return httpClient(`${BASE_URL}/extraccion`, { method: "post" });
};

export const iniciarAnalisis = (): Promise<SyncResponse<ITareaResponse>> => {
  return httpClient(`${BASE_URL}/analisis`, { method: "post" });
};

export const registrarDecision = (
  payload: DecisionPayload
): Promise<SyncResponse<any>> => {
  return httpClient(`${BASE_URL}/decisiones`, {
    method: "post",
    body: payload,
  });
};

export const sugerirMasivo = (): Promise<SyncResponse<any>> => {
  return httpClient(`${BASE_URL}/decisiones/sugerir-masivo`, { method: "post" });
};

export const confirmarMasivo = (
  body: { motivo: string }
): Promise<SyncResponse<any>> => {
  return httpClient(`${BASE_URL}/decisiones/confirmar-masivo`, { method: "post", body });
};

export const iniciarMigracion = (): Promise<SyncResponse<ITareaResponse>> => {
  return httpClient(`${BASE_URL}/migracion`, { method: "post" });
};

export const getProgreso = (
  idTarea: number
): Promise<SyncResponse<IProgresoResponse>> => {
  return httpClient(`${BASE_URL}/tareas/${idTarea}`, { method: "get" });
};

export const getDetalleTarea = (
  idTarea: number
): Promise<SyncResponse<any[]>> => {
  return httpClient(`${BASE_URL}/tareas/${idTarea}/detalle`, {
    method: "get",
  });
};

export const getErroresTarea = (
  idTarea: number
): Promise<SyncResponse<any[]>> => {
  return httpClient(`${BASE_URL}/tareas/${idTarea}/errores`, {
    method: "get",
  });
};

export const descargarReporteTarea = async (idTarea: number) => {
  const response = await httpClient<ArrayBuffer>(`${BASE_URL}/tareas/${idTarea}/reporte`, {
    method: "get",
    config: { responseType: "arraybuffer" },
  } as any);

  const blob = new Blob([response], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });

  const url = window.URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `reporte-sincronizacion-${idTarea}.xlsx`;
  link.click();
  window.URL.revokeObjectURL(url);
};

export const getResumen = (): Promise<SyncResponse<IResumenResponse>> => {
  return httpClient(`${BASE_URL}/resumen`, { method: "get" });
};

export const getPendientes = (
  params: GetPendientesParams
): Promise<SyncResponse<IPendientesResponse>> => {
  return httpClient(`${BASE_URL}/pendientes${buildQuery(params)}`, {
    method: "get",
  });
};