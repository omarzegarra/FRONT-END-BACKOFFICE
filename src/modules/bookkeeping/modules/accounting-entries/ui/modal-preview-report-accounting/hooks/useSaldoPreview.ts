import { useEffect, useState } from "react";
import { getReportSaldoCuentaDolares2Digitos, getReportSaldoCuentasDolares10Digitos } from "../../../services/saldos-contables.service";
import { getLastDayOfMonthToReport } from "modules/bookkeeping/modules/accounting-close/util/getLastDayOfMonthToReport";

export type SaldoReportType = 'SALDO_2' | 'SALDO_10';

export interface SaldoPreviewResponse {
  cuenta: string;
  nombre: string;
  saldoApertura: number;
  saldoCierre: number;
  saldoDebe: number;
  saldoHaber: number;
}

export const useSaldoPreview = (
  context: { companyCode: number; periodo: string } | null,
  type: SaldoReportType
) => {
  const [data, setData] = useState<SaldoPreviewResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!context) return;

    setIsLoading(true);
    setIsError(false);

    const fechaProceso = getLastDayOfMonthToReport(context.periodo || "");

    let request;

    switch (type) {
      case 'SALDO_2':
        request = getReportSaldoCuentaDolares2Digitos({
          companyCode: context.companyCode,
          periodo: fechaProceso,
        });
        break;

      case 'SALDO_10':
        request = getReportSaldoCuentasDolares10Digitos({
          companyCode: context.companyCode,
          periodo: fechaProceso, // MM/YYYY
        });
        break;

      default:
        setIsError(true);
        setIsLoading(false);
        return;
  }
    
  request
    .then((res) => {
      setData(res.data);
    })
    .catch(() => setIsError(true))
    .finally(() => setIsLoading(false));

    
  }, [context, type]);
  return { data, isLoading, isError };
};