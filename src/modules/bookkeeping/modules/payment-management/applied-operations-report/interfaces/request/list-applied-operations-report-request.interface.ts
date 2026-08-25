export interface ListAppliedOperationsReportRequest {
  fechaInicio: string | null;
  fechaFin: string | null;
  codigoBanco: number | null;
  codigoMoneda: number | null;
  estado: string | null;
  page: number;
  size: number;
}