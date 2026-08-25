import { useQuery } from "@tanstack/react-query";
import { getFMListFund } from "../modules/calculator/services/calculator.service";
import { formatFMListInvestmentFundsAdapter } from "modules/mutual-funds/adapter/mutual-funds.adapter";

export const useGetFMInvesmentFundList = () => {
  const { data: investmentFundList, isFetching: isFetchingInvesmentFundList } = useQuery({
    queryKey: ['saf-fm-investment-fund-list'],
    queryFn: async () => {
        console.log('[useGetFMInvesmentFundList] Ejecutando queryFn → llamando getFMListFund');
        const raw = await getFMListFund();
        console.log('[useGetFMInvesmentFundList] Respuesta raw:', raw.data);
        const adapted = formatFMListInvestmentFundsAdapter(raw.data);
        console.log('[useGetFMInvesmentFundList] Lista adaptada:', adapted.length, 'items');
        return adapted;
    },
    initialData: [],
  });

  return {
    investmentFundList,
    isFetchingInvesmentFundList
  };
}