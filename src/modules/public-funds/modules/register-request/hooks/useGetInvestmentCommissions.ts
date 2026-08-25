import { useQuery } from "@tanstack/react-query"
import { getInvesmentValue, getInvestmentComission } from "../services/register-request.service";
import { useDebounce } from "use-debounce";
import { useEffect, useState } from "react";

interface IGetInvestmentCommissionsRequest {
  investmentDate: string;
  investmentFundCode: string;
  quotas: number;
  quotasMin: number | null;
  operationType: string | null;
}

export const useGetInvestmentCommissions = ({ investmentDate, investmentFundCode, quotas, quotasMin, operationType }: IGetInvestmentCommissionsRequest) => {

  const [debouncedQuotas] = useDebounce(quotas, 500);
  const [isDebouncing, setIsDebouncing] = useState(false);

  useEffect(() => {
    if (quotas) {
      setIsDebouncing(true);
    }
  }, [quotas]);

  useEffect(() => {
    if (debouncedQuotas) {
      setIsDebouncing(false);
    }
  }, [debouncedQuotas]);

  const { data: investmentCommissions, isFetching: isFetchingInvesmentCommissions } = useQuery({
    queryKey: ["getInvestmentCommissions", investmentFundCode, investmentDate, debouncedQuotas, quotasMin, operationType],
    queryFn: async () => {
      const { data: { valorInversion } } = await getInvesmentValue(investmentFundCode, investmentDate, debouncedQuotas);
      let comisionesIntermediacion = "0";
      let montoDepositado = valorInversion;
      if (operationType == "C") {
        const { data } = await getInvestmentComission(investmentFundCode, valorInversion);
        comisionesIntermediacion = data.comisionesIntermediacion;
        montoDepositado = data.montoDepositado;
      }
      return {
        valorInversion: Number(valorInversion),
        comisionesIntermediacion: Number(comisionesIntermediacion),
        montoDepositado: Number(montoDepositado)
      }
    },
    enabled: !!investmentDate && !!investmentFundCode && !!debouncedQuotas && debouncedQuotas > 0 && quotasMin !== null && quotasMin >= 0,
  });
  const isLoading = isDebouncing || isFetchingInvesmentCommissions
  return {
    investmentCommissions,
    isFetchingInvesmentCommissions: isLoading
  }
}
