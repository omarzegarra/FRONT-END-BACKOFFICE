import { useEffect, useState } from "react";
import { IIndiceLibroMayorMonedaResponse } from "../../../interface/accounting-entries.interface";
import { getReportLibroMayorMonedaNacional } from "../../../services/indices-contables.service";
import { toDayOnePeriod } from "../util/toDayOnePeriod";

export const useIndiceLibroMayorPreview = (
  context: { companyCode: number; periodo: string } | null
) => {
  const [data, setData] = useState<IIndiceLibroMayorMonedaResponse[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
      if (!context) return;
  
      setIsLoading(true);
      setIsError(false);
  
      getReportLibroMayorMonedaNacional({
            companyCode: context.companyCode,
            periodo: toDayOnePeriod(context.periodo),
      })
      .then((res) => {
        setData(res.data);
      })
      .catch(() => setIsError(true))
      .finally(() => setIsLoading(false));
      
      
    }, [context]);

  return { data, isLoading, isError };
};