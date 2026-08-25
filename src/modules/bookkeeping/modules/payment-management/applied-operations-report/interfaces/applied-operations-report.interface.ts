export interface AppliedOperationsReportFiltersForm {
  fechaInicio: string;
  fechaFin: string;
  codigoBanco: string;
  codigoMoneda: string;
  estado: string;
}

export const APPLIED_OPERATIONS_REPORT_FILTERS_DEFAULT: AppliedOperationsReportFiltersForm = {
  fechaInicio: '',
  fechaFin: '',
  codigoBanco: '',
  codigoMoneda: '',
  estado: '',
};