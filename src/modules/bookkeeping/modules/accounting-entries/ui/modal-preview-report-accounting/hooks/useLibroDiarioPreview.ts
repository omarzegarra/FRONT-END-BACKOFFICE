import { useEffect, useState } from "react";
import { getReportLibroDiarioNumeroDocumento } from "../../../services/libro-contable.service";
import { ILibroDiarioResponse } from "../../../interface/accounting-entries.interface";
import { toDayOnePeriod } from "../util/toDayOnePeriod";

export const useLibroDiarioPreview = (
  context: { companyCode: number; periodo: string } | null
) => {
  const [data, setData] = useState<ILibroDiarioResponse[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);
  

  useEffect(() => {
    if (!context || !context.periodo) return;

    setIsLoading(true);
    setIsError(false);

    getReportLibroDiarioNumeroDocumento({
      companyCode: context.companyCode,
      periodo: getLastDayOfMonth(context.periodo),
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

function getLastDayOfMonth(periodo: string): string {
  const [month, year] = periodo.split('/');
  // Crear fecha del día 0 del mes siguiente = último día del mes actual
  const lastDay = new Date(parseInt(year), parseInt(month), 0);
  const day = lastDay.getDate().toString().padStart(2, '0');
  return `${day}/${month}/${year}`;
}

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