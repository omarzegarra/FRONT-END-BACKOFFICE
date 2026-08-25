import { ObservationType } from "../interface/monthly-payments-ui.interface";

// Base de la ruta del módulo (debe coincidir con la carpeta física en app/intranet/(modules))
export const MONTHLY_PAYMENTS_BASE = "/intranet/conciliaciones-saf";

export const MONTHLY_PAYMENTS_ROUTES = {
  EXPENSE_PANEL: `${MONTHLY_PAYMENTS_BASE}/panel-gastos`,
  HISTORICAL_REPORT: `${MONTHLY_PAYMENTS_BASE}/reporte-gastos-historicos`,
};

// Estado de las vistas: 0 = Panel de Gastos, 1 = Reporte Histórico (Api 1)
export const VISTA_ESTADO = {
  PANEL: 0,
  HISTORICO: 1,
} as const;

// Opción por defecto de los combos ("TODOS")
export const ALL_OPTION = { value: "", label: "TODOS" };

// Combo de observaciones (Panel de Gastos)
export const OBSERVATION_OPTIONS = [
  ALL_OPTION,
  { value: "SIN", label: "Sin Observaciones" },
  { value: "CON", label: "Con Observaciones" },
];

// Combo de estado (Reporte Histórico)
export const STATE_OPTIONS = [
  ALL_OPTION,
  { value: "PROCESADO", label: "Procesado" },
  { value: "NO PROCESADO", label: "No Procesado" },
];

// Tamaños de página disponibles (estándar del proyecto: incluye "Todos")
export const PAGE_SIZE_OPTIONS = [
  { value: "5", label: "5" },
  { value: "50", label: "50" },
  { value: "-1", label: "Todos" },
];
export const DEFAULT_PAGE_SIZE = 5;

// Columnas TRX del panel (orden y header exactos del HTML).
export const EXPENSE_PANEL_TRX_COLUMNS: {
  key: keyof import("../interface/monthly-payments-ui.interface").IExpensePanelRow;
  label: string;
}[] = [
  { key: "comAdm", label: "Com Adm" },
  { key: "comAdmDeuda", label: "Com Adm Deuda" },
  { key: "valoriz", label: "Valoriz" },
  { key: "contrib", label: "Contrib" },
  { key: "custodia", label: "Custodia" },
  { key: "tasaSmv", label: "Tasa SMV" },
  { key: "auditoria", label: "Auditoría" },
  { key: "vigilancia", label: "Vigilancia" },
  { key: "repOblig", label: "Rep Oblig" },
  { key: "garantia", label: "Garantía" },
  { key: "fidGarantia", label: "Fid. Garantía" },
];

// Headers fijos de la tabla del Reporte Histórico.
export const HISTORICAL_REPORT_COLUMNS = [
  { key: "fondo", label: "Fondo", align: "center" },
  { key: "nombreFondo", label: "Nombre del Fondo", align: "left" },
  { key: "trx", label: "TRX", align: "center" },
  { key: "banco", label: "Banco", align: "center" },
  { key: "moneda", label: "Moneda", align: "center" },
  { key: "estado", label: "Estado", align: "center" },
  { key: "motivo", label: "Motivo", align: "left" },
  { key: "monto", label: "Monto", align: "right" },
  { key: "saldoBanco", label: "Saldo Banco", align: "right" },
  { key: "provisionActual", label: "Provisión Actual", align: "right" },
  { key: "fechaProceso", label: "Fecha Proceso", align: "center" },
] as const;

// Catálogo de observaciones (COMPO-02 del HTML). El texto se arma con la fila.
export const OBSERVATION_CATALOG: Record<
  ObservationType,
  { label: string; build: (row: any) => string }
> = {
  FECHA_CIERRE: {
    label: "Fecha de Cierre",
    build: (row) =>
      `La fecha de cierre ${row.fechaCierre} no cuadra con la fecha de operación estándar del fondo. Verificar el calendario de valorización.`,
  },
  PROVISION_INSUFICIENTE: {
    label: "Provisión Insuficiente",
    build: (row) =>
      `El gasto registrado supera la provisión contable disponible. El gasto no puede ser mayor a la provisión.`,
  },
  SALDO_INSUFICIENTE: {
    label: "Saldo Final Negativo",
    build: (row) =>
      `El saldo final calculado de ${row.saldoFinal?.value ?? "—"} es negativo. El saldo del fondo no puede ser menor a cero.`,
  },
};

export const PROCESS_STATE = {
  PROCESSED: "PROCESADO",
  NOT_PROCESSED: "NO PROCESADO",
};
