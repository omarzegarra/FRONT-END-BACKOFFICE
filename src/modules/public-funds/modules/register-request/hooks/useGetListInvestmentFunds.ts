import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { formatListInvestmentFundsAdapter } from "modules/public-funds/adapter/public-fund-adapter";
import { PLACEMENT_TYPE } from "modules/public-funds/const";
import { getListFundDispPropio, getListFundDispTercero } from "modules/public-funds/services/public-funds.service";

export const useGetListInvestmentFunds = ({ placementType }: { placementType: string }) => {
  const user = useAuthStore((state) => state.user);

  const { data: investmentFundList, isFetching: isFetchingInvesmentFundList } = useQuery({
    queryKey: ['saf-public-funds', placementType, user],
    queryFn: async () => {
      if (placementType == PLACEMENT_TYPE.propio) {
        const raw = await getListFundDispPropio(user);
        return formatListInvestmentFundsAdapter(raw.data);
      } else {
        const raw = await getListFundDispTercero();
        return formatListInvestmentFundsAdapter(raw.data);
      }
    },
    enabled: !!user,
    initialData: [],
  });

  return {
    investmentFundList,
    isFetchingInvesmentFundList
  };
}