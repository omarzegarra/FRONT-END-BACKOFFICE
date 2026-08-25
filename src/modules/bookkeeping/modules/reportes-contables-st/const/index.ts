import { ReportItem } from "../interface/reportes-contables.interface";

export const FILTERS_REPORTES_CONTABLES_DEFAULT = {
    patrimonio: "",
    periodo: ""
}

export type ReportKey =
  | 'LIBRO_DIARIO'
  | 'LIBRO_MAYOR'
  | 'LIBRO_CAJA'
  | 'IDX_LIBRO_MAYOR'
  | 'IDX_LIBRO_CAJA'
  | 'BAL_COMP_2'
  | 'BAL_COMP_10'
  | 'BAL_ANALITICO_10'
  | 'SALDO_2'
  | 'SALDO_10'
  | 'PC_TIPO'
  | 'PC_RESUMEN'
  | 'PC_PLAN'
  | 'PC_ESTRUCTURA'
  | 'PC_SALDO_CERO'
  | 'PC_ESTADO'
  | 'PC_SALDOS_MENSUALES'
  | 'PC_COMPARATIVO';

export const REPORTS_CONFIG: ReportItem[] = [
  { key: 'LIBRO_DIARIO', label: 'Libro Diario', group: 'Libros contables' },
  { key: 'LIBRO_MAYOR', label: 'Libro Mayor', group: 'Libros contables' },
  { key: 'LIBRO_CAJA', label: 'Libro Caja y Bancos', group: 'Libros contables' },

  // { key: 'IDX_LIBRO_MAYOR', label: 'SCOR409 - Índice Libro Mayor', group: 'Índices' },
  // { key: 'IDX_LIBRO_CAJA', label: 'SCOR409 - Índice Libro Caja y Bancos', group: 'Índices' },

  { key: 'BAL_COMP_2', label: 'Balance de comprobación (2 dígitos)', group: 'Balances' },
  { key: 'BAL_COMP_10', label: 'Balance de comprobación (10 dígitos)', group: 'Balances' },
  { key: 'BAL_ANALITICO_10', label: 'Balance de comprobación (10 dígitos)', group: 'Balances' },

  { key: 'SALDO_2', label: 'Saldos por cuenta en dolares (2 dígitos)', group: 'Saldos' },
  { key: 'SALDO_10', label: 'Saldos por cuenta en dolares (10 dígitos)', group: 'Saldos' },

  { key: 'PC_TIPO',            label: 'Tipo de cuenta',          group: 'Plan Cuentas' },
  { key: 'PC_RESUMEN',         label: 'Resumen de cuenta mayor', group: 'Plan Cuentas' },
  { key: 'PC_PLAN',            label: 'Plan de cuentas',         group: 'Plan Cuentas' },
  { key: 'PC_ESTRUCTURA',      label: 'Estructura jerarquica',   group: 'Plan Cuentas' },
  { key: 'PC_SALDO_CERO',      label: 'Saldos cero',             group: 'Plan Cuentas' },
  { key: 'PC_ESTADO',          label: 'Cuentas por estado',      group: 'Plan Cuentas' },
  { key: 'PC_SALDOS_MENSUALES',label: 'Saldos mensuales',        group: 'Plan Cuentas' },
  { key: 'PC_COMPARATIVO',     label: 'Comparativo cierre',      group: 'Plan Cuentas' },
];

export const PDF_CONFIG: Record<ReportKey, {
  elementId: string;
  filename: string;
  orientation?: 'portrait' | 'landscape';
}> = {
  LIBRO_DIARIO: {
    elementId: 'libro-diario-pdf',
    filename: 'SCOR407_LIBRO_DIARIO.pdf',
    orientation: 'landscape',
  },
  LIBRO_MAYOR: {
    elementId: 'libro-mayor-pdf',
    filename: 'SCOR409_LIBRO_MAYOR.pdf',
    orientation: 'landscape',
  },
  LIBRO_CAJA: {
    elementId: 'libro-caja-pdf',
    filename: 'SCOR429_LIBRO_CAJA.pdf',
    orientation: 'landscape',
  },

  IDX_LIBRO_MAYOR: {
    elementId: 'indice-libro-mayor-pdf',
    filename: 'SCOR409_INDICE_LIBRO_MAYOR.pdf',
    orientation: 'portrait'
  },
  IDX_LIBRO_CAJA: {
    elementId: 'indice-caja-pdf',
    filename: 'SCOR409_INDICE_CAJA.pdf',
    orientation: 'portrait'
  },

  BAL_COMP_2: {
    elementId: 'balance-pdf',
    filename: 'SCOR133_BALANCE_2.pdf',
    orientation: 'landscape',
  },
  BAL_COMP_10: {
    elementId: 'balance-pdf',
    filename: 'SCOR131B_BALANCE_10.pdf',
    orientation: 'landscape',
  },
  BAL_ANALITICO_10: {
    elementId: 'balance-pdf',
    filename: 'SCOR137_BALANCE_ANALITICO.pdf',
    orientation: 'landscape',
  },

  SALDO_2: {
    elementId: 'saldo-pdf',
    filename: 'SCOR140_SALDOS_2.pdf',
    orientation: 'landscape',
  },
  SALDO_10: {
    elementId: 'saldo-pdf',
    filename: 'SCOR141_SALDOS_10.pdf',
    orientation: 'landscape',
  },
  PC_TIPO: { 
    elementId: 'pc-tipo-pdf',
    filename: 'PC_TIPO.pdf' 
  },
  PC_RESUMEN: {
    elementId: 'pc-resumen-pdf',
    filename: 'PC_RESUMEN.pdf'
  },
  PC_PLAN: {
    elementId: 'pc-plan-pdf',
    filename: 'PC_PLAN.pdf'
  },
  PC_ESTRUCTURA: {
    elementId: 'pc-estructura-pdf',
    filename: 'PC_ESTRUCTURA.pdf'
  },
  PC_SALDO_CERO: {
    elementId: 'pc-saldo-cero-pdf',
    filename: 'PC_SALDO_CERO.pdf'
  },
  PC_ESTADO: {
    elementId: 'pc-estado-pdf',
    filename: 'PC_ESTADO.pdf'
  },
  PC_SALDOS_MENSUALES: {
    elementId: 'pc-saldos-mensuales-pdf',
    filename: 'PC_SALDOS_MENSUALES.pdf'
  },
  PC_COMPARATIVO: {
    elementId: 'pc-comparativo-pdf',
    filename: 'PC_COMPARATIVO.pdf'
  },
};