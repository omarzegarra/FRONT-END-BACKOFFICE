import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useQuery } from "@tanstack/react-query";
import { getListInvestmentFunds } from "../services/simulator.service";
import { formatListInvesmentFundsAdapter } from "../adapter/simulator-adapter";

export const useGetListInvFunds = () => {
	let userName = useAuthStore((state) => state.user);

	const { data: fundsList, isFetching: isFetchingInvFundList } = useQuery({
		queryKey: ['saf-simulator-funds', userName ],
		queryFn: async () => {
			const raw = await getListInvestmentFunds(userName);

			return formatListInvesmentFundsAdapter(raw.data);
		},
		initialData: [],
		enabled: !!userName
	});

	return {
		fundsList,
		isFetchingInvFundList
	};
};