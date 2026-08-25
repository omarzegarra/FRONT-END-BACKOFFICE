import { AccountingContext } from "../types/accounting";
import { getLastDayOfMonth } from "modules/bookkeeping/modules/accounting-close/util/getLastDayOfMonth";

export const buildReportParams = (context: AccountingContext) => {
  const fechaProceso = getLastDayOfMonth(context.periodo);
  const [ano, mes, dia] = fechaProceso.split("-").map(Number);
  const periodo_ddMMyyyy = convertMonthYearToISO(context.periodo);
//   const periodo_MMyyyy = convertISOToMonthYear(context.periodo);
  return {
    baseParams: {
      companyCode: context.companyCode,
      periodo: fechaProceso,
    },
    baseParams_v2: {
      companyCode: context.companyCode,
      periodo: periodo_ddMMyyyy,
    },
    baseParams_v3: {
      cia: context.companyCode,
      ano,
      mes,
      diaDesde: 1,
      diaHasta: dia,
    },
    baseParams_v4: {
      companyCode: context.companyCode,
      periodo: context.periodo,
    },
  };
};

const convertMonthYearToISO = (value: string): string => {
    // value viene como MM/yyyy
    const [month, year] = value.split("/").map(Number);

    if (!month || !year) {
        throw new Error("Fecha inválida: " + value);
    }

    // Obtener último día del mes
    const lastDay = new Date(year, month, 0).getDate(); // 0 = último día del mes anterior

    // Formato ISO yyyy-mm-dd
    return `${lastDay}/${String(month).padStart(2, "0")}/${year}`;
};

export const convertISOToMonthYear = (value: string): string => {
  // value esperado: yyyy-mm-dd
  const [year, month, day] = value.split("-").map(Number);

  if (!year || !month || !day) {
    throw new Error("Fecha ISO inválida: " + value);
  }

  return `${String(month).padStart(2, "0")}/${year}`;
};