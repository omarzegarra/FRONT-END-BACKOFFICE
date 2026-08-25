import { useEffect, useState } from "react";
import { getReportLibroCajaBancos } from "../../../services/libro-contable.service";
import { ILibroCajaBancosResponse } from "../../../interface/accounting-entries.interface";
import { toDayOnePeriod } from "../util/toDayOnePeriod";

export const useLibroCajaPreview = (
  context: { companyCode: number; periodo: string } | null
) => {
  const [data, setData] = useState<ILibroCajaBancosResponse[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (!context) return; 

    setIsLoading(true);
    setIsError(false);

    getReportLibroCajaBancos({
        companyCode: context.companyCode,
        periodo: toDayOnePeriod(context.periodo),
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