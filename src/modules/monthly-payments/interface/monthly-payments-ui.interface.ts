// ─────────────────────────────────────────────────────────────
// Modelos de UI: filas ya normalizadas para pintar en tabla.
// Cada celda TRX se descompone en { value, isRed } a partir de "R|1697.55".
// ─────────────────────────────────────────────────────────────

export interface ICellValue {
  value: string; // valor formateado a mostrar (sin el prefijo "R|")
  isRed: boolean; // true si el backend marcó la celda con "R|"
}

export type ObservationType =
  | "FECHA_CIERRE"
  | "PROVISION_INSUFICIENTE"
  | "SALDO_INSUFICIENTE";

// Fila de la tabla del Panel de Gastos ya adaptada.
export interface IExpensePanelRow {
  id: string; // clave única (codFondo-moneda-banco-fechaCierre-idx)
  codFondo: number;
  nombreFondo: string;
  fechaCierre: string;
  fechaCierreIsRed: boolean;
  codMoneda: string;
  bancoCargo: string;
  comAdm: ICellValue;
  comAdmDeuda: ICellValue;
  valoriz: ICellValue;
  contrib: ICellValue;
  custodia: ICellValue;
  tasaSmv: ICellValue;
  auditoria: ICellValue;
  vigilancia: ICellValue;
  repOblig: ICellValue;
  garantia: ICellValue;
  fidGarantia: ICellValue;
  saldoBanco: ICellValue;
  saldoFinal: ICellValue;
  saldoFinalIsRed: boolean;
  observaciones: string;
  hasObservations: boolean; // observaciones === "CON OBSERVACIONES"
  observationTypes: ObservationType[]; // tipos inferidos para el modal
  pks: number[];
}

// Fila de la tabla del Reporte de Gastos Históricos ya adaptada.
export interface IHistoricalReportRow {
  id: string;
  fondo: number;
  nombreFondo: string;
  trx: number;
  banco: string;
  moneda: string;
  estado: string;
  motivo: string;
  monto: string; // formateado
  saldoBanco: string;
  provisionActual: string;
  fechaProceso: string;
  isProcessed: boolean; // estado === "PROCESADO"
}

// Item para combos genéricos (value/label) consumido por CustomSelectStandalone.
export interface ISelectOption {
  value: string;
  label: string;
}
