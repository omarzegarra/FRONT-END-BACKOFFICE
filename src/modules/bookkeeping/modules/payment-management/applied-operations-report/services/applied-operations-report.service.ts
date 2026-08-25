import httpClient from "@global/providers/HttpProvider/http.service";
import { ExportAppliedOperationsReportRequest } from "../interfaces/request/export-applied-operations-report-request.interface";
import { ListAppliedOperationsReportRequest } from "../interfaces/request/list-applied-operations-report-request.interface";
import { ListAppliedOperationsReportResponse } from "../interfaces/response/list-applied-operations-report-response.interface";

const BASE_PATH = '/gestion-pagos-st/gestion-pagos/aplicacion-pago/consulta';

const buildBody = (params: ExportAppliedOperationsReportRequest) => ({
  fechaInicio: params.fechaInicio || null,
  fechaFin: params.fechaFin || null,
  codigoBanco: params.codigoBanco || null,
  codigoMoneda: params.codigoMoneda || null,
  estado: params.estado || null,
});

export const listAppliedOperationsReport = async (
  params: ListAppliedOperationsReportRequest
): Promise<ListAppliedOperationsReportResponse> => {
  return httpClient(`${BASE_PATH}/listar?page=${params.page}&size=${params.size}`, {
    method: 'post',
    body: buildBody(params),
  });
};

const parseFilename = (contentDisposition?: string): string => {
  if (!contentDisposition) return 'reporte-operaciones-aplicadas.xlsx';
  const utf8Match = contentDisposition.match(/filename\*=UTF-8''([^;]+)/i);
  if (utf8Match?.[1]) return decodeURIComponent(utf8Match[1]);
  const defaultMatch = contentDisposition.match(/filename="?([^"]+)"?/i);
  return defaultMatch?.[1] ?? 'reporte-operaciones-aplicadas.xlsx';
};

export const exportAppliedOperationsReport = async (
  params: ExportAppliedOperationsReportRequest
): Promise<{ blob: Blob; filename: string }> => {
  const response = await httpClient<{ data: Blob; headers: Record<string, string> }>(
    `${BASE_PATH}/reporte`,
    {
      method: 'post',
      expectedType: 'Blob',
      body: buildBody(params),
    }
  );
  return {
    blob: response.data,
    filename: parseFilename(response.headers['content-disposition']),
  };
};