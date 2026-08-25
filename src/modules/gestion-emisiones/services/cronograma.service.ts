import httpClient from "@global/providers/HttpProvider/http.service";
import {
  CronogramaConsolidadoResponse,
  CronogramaVersionesResponse,
  RegistrarPagoCuotaRequest,
  RegistrarPagoCuotaResponse,
} from "../types/cronograma.types";

export const getCronogramaVersiones = async (
  nemonico: string,
): Promise<CronogramaVersionesResponse> => {
  return httpClient<CronogramaVersionesResponse>(
    `st-emisiones/api/v1/cronogramas/${nemonico}/versiones`,
    { method: "get" },
  );
};

export const getCronogramaConsolidado = async (
  nemonico: string,
): Promise<CronogramaConsolidadoResponse> => {
  return httpClient<CronogramaConsolidadoResponse>(
    `st-emisiones/api/v1/cronogramas/${nemonico}/consolidado`,
    { method: "get" },
  );
};

export const getCronogramaCompleto = async (
  nemonico: string,
): Promise<CronogramaConsolidadoResponse> => {
  return httpClient<CronogramaConsolidadoResponse>(
    `st-emisiones/api/v1/cronogramas/${nemonico}/consolidado-completo`,
    { method: "get" },
  );
};

export const getCronogramaHistorico = async (
  nemonico: string,
): Promise<CronogramaConsolidadoResponse> => {
  return httpClient<CronogramaConsolidadoResponse>(
    `st-emisiones/api/v1/cronogramas/${nemonico}/historico`,
    { method: "get" },
  );
};

export const registrarPagoCuota = async (
  payload: RegistrarPagoCuotaRequest,
): Promise<RegistrarPagoCuotaResponse> => {
  return httpClient<RegistrarPagoCuotaResponse>(
    `st-emisiones/api/v1/cronogramas/pagos`,
    {
      method: "post",
      body: payload,
    },
  );
};

export const exportarCronogramaExcel = async (
  nemonico: string,
  tipo: string,
  usuario?: string,
  vistaInversionista = false,
  ccli01?: string,
): Promise<{ data: Blob; headers: any }> => {
  const params = new URLSearchParams({ tipo });
  if (usuario) params.set("usuario", usuario);
  if (vistaInversionista) params.set("vistaInversionista", "true");
  if (vistaInversionista && ccli01) params.set("ccli01", ccli01);

  return httpClient<{ data: Blob; headers: any }>(
    `st-emisiones/api/v1/cronogramas/${nemonico}/exportar-excel?${params.toString()}`,
    {
      method: "get",
      expectedType: "Blob",
    },
  );
};

export const getCuentasPatrimonio = async (moneda?: string) => {
  const params = moneda ? `?moneda=${encodeURIComponent(moneda)}` : "";
  return httpClient<any>(
    `st-emisiones/api/v1/cronogramas/cuentas-patrimonio${params}`,
    {
      method: "get",
    },
  );
};

export const exportarCronogramaPDF = async (
  nemonico: string,
  tipo: string,
  usuario?: string,
  vistaInversionista = false,
  ccli01?: string,
): Promise<{ data: Blob; headers: any }> => {
  const params = new URLSearchParams({ tipo });
  if (usuario) params.set("usuario", usuario);
  if (vistaInversionista) params.set("vistaInversionista", "true");
  if (vistaInversionista && ccli01) params.set("ccli01", ccli01);

  return httpClient<{ data: Blob; headers: any }>(
    `st-emisiones/api/v1/cronogramas/${nemonico}/exportar-pdf?${params.toString()}`,
    {
      method: "get",
      expectedType: "Blob",
    },
  );
};
