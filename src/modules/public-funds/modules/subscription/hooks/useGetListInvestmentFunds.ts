import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useSubscriptionContext } from "../provider/SubscriptionFundProvider";
import { formatListInvestmentFundsAdapter } from "modules/public-funds/adapter/public-fund-adapter";
import { PLACEMENT_TYPE } from "modules/public-funds/const";
import { getServiceListFundFromPerfilPropio, getServiceListFundFromPerfilTercero } from "modules/public-funds/utils";


export const useGetListInvestmentFunds = () => {
	const user = useAuthStore((state) => state.user);
	const { placementType, perfil } = useSubscriptionContext();

	const { data: investmentFundList, isFetching: isFetchingInvesmentFundList } = useQuery({
		queryKey: ['saf-public-funds', placementType, user],
		queryFn: async () => {
			if (placementType == PLACEMENT_TYPE.propio) {
				const listarFondoMethod = getServiceListFundFromPerfilPropio(perfil);
				const raw = await listarFondoMethod(user);
				return formatListInvestmentFundsAdapter(raw.data);
			} else {
				const listarFondoMethod = getServiceListFundFromPerfilTercero(perfil);
				const raw = await listarFondoMethod();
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