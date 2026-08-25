import { useEffect, useState } from "react";
import { ILibroMayorResponse } from "../../../interface/accounting-entries.interface";
import { getReportLibroMayorCuentaMonedaNacional } from "../../../services/libro-contable.service";
import { getLastDayOfMonthToReport } from "modules/bookkeeping/modules/accounting-close/util/getLastDayOfMonthToReport";

export const useLibroMayorPreview = (
  context: { companyCode: number; periodo: string } | null
) => {
  const [data, setData] = useState<ILibroMayorResponse[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!context) return;

    setIsLoading(true);
    setIsError(false);

    getReportLibroMayorCuentaMonedaNacional({
        companyCode: context.companyCode,
        periodo: getLastDayOfMonthToReport(context.periodo),
        page: 0,
        size: 1000
      })
        .then((res) => {
          setData(res.data);
        })
        .catch(() => setIsError(true))
        .finally(() => setIsLoading(false));
    }, [context]);

  return { data, isLoading, isError };
};

export const toDayOneNextMonthPeriod = (period: string): string => {
  // period: "MM/YYYY"
  const [month, year] = period.split("/").map(Number);

  const date = new Date(year, month, 1); 
  // 👆 month ya es +1 porque JS es 0-based

  const day = "01";
  const nextMonth = String(date.getMonth() + 1).padStart(2, "0");
  const nextYear = date.getFullYear();

  return `${day}/${nextMonth}/${nextYear}`;
};