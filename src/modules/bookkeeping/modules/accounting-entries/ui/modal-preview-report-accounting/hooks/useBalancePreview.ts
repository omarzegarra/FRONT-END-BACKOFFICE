import { useEffect, useState } from "react";
import { BalancePreviewResponse, BalanceReportType } from "../BalanceTable";
import { getReportBalanceComprobacion2Digitos, getReportBalanceComprobacionConsolidado, getReporteBalanceEEFF } from "../../../services/balances-contables.service";
import { toDayOnePeriod } from "../util/toDayOnePeriod";
import { normalizePeriodo } from "../util/normalizePeriodo";

export const useBalancePreview = (
  context: { companyCode: number; periodo: string } | null,
  type: BalanceReportType
) => {
  const [data, setData] = useState<BalancePreviewResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

    useEffect(() => {
      if (!context) return;

      setIsLoading(true);
      setIsError(false);

      const periodo_ddMMyyyy = toDayOnePeriod(context.periodo);

      let request;

      switch (type) {
        case 'BAL_COMP_2':
          request = getReportBalanceComprobacion2Digitos({
            companyCode: context.companyCode,
            periodo: periodo_ddMMyyyy,
          });
          break;

        case 'BAL_COMP_10':
          request = getReportBalanceComprobacionConsolidado({
            companyCode: context.companyCode,
            periodo: normalizePeriodo(context.periodo), // MM/YYYY
          });
          break;

        case 'BAL_ANALITICO_10':
          request = getReporteBalanceEEFF({
            companyCode: context.companyCode,
            periodo: normalizePeriodo(context.periodo),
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

  console.log('Fetching balance preview with context:', data);

  return { data, isLoading, isError };
};