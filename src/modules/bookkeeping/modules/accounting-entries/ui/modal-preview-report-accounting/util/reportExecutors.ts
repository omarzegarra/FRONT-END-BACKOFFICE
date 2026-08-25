import { ReportKey } from "../ModalPreviewReportAccounting";
import { AccountingContext } from "../types/accounting";
import { buildReportParams } from "./reportParams";
import { executeReport } from "../../../services/execute-report";

export const REPORT_EXECUTORS: Record<
  ReportKey,
  (context: AccountingContext) => Promise<any>
> = {
  LIBRO_DIARIO: (ctx) => {
    const { baseParams_v2 } = buildReportParams(ctx);
    return executeReport('libroDiario', baseParams_v2);
  },

  LIBRO_MAYOR: (ctx) => {
    const { baseParams_v2 } = buildReportParams(ctx);
    return executeReport('libroMayor', baseParams_v2);
  },

  LIBRO_CAJA: (ctx) => {
    const { baseParams_v2 } = buildReportParams(ctx);
    return executeReport('libroCajaYBanco', baseParams_v2);
  },

  IDX_LIBRO_MAYOR: (ctx) => {
    const { baseParams_v2 } = buildReportParams(ctx);
    return executeReport('indiceLibroMayor', baseParams_v2);
  },

  IDX_LIBRO_CAJA: (ctx) => {
    const { baseParams_v2 } = buildReportParams(ctx);
    return executeReport('indiceLibroMayor', baseParams_v2);
  },

  BAL_COMP_2: (ctx) => {
    const { baseParams_v2 } = buildReportParams(ctx);
    return executeReport('balanceComprobacion2Digitos', baseParams_v2);
  },

  BAL_COMP_10: (ctx) => {
    const { baseParams_v4 } = buildReportParams(ctx);
    return executeReport('balanceComprobacion10Digitos', baseParams_v4);
  },

  BAL_ANALITICO_10: (ctx) => {
    const { baseParams_v4 } = buildReportParams(ctx);
    return executeReport('balanceA10Digitos', baseParams_v4);
  },

  SALDO_2: (ctx) => {
    const { baseParams_v2 } = buildReportParams(ctx);
    return executeReport('saldoCtas2Digitos', baseParams_v2);
  },

  SALDO_10: (ctx) => {
    const { baseParams_v2 } = buildReportParams(ctx);
    return executeReport('saldoCtas10Digitos', baseParams_v2);
  },
};