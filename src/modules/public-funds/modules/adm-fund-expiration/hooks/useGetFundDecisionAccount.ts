import { useQuery } from "@tanstack/react-query";
import { getFundDecisionAccById } from "../services/fund-expiration.service";

export const useGetFundDecisionAccount = (fundDecisionConfig: number) => {
    
	const { data: fundDecisionAccount, isFetching: isFetchingFundDecisionAccount } = useQuery({
		queryKey: ['getFundDecisionAccount', fundDecisionConfig],
		queryFn: async () => {
			const raw = await getFundDecisionAccById(fundDecisionConfig);
	
			return raw.data;
		},
		enabled: !!fundDecisionConfig
	});

	return {
		fundDecisionAccount,
		isFetchingFundDecisionAccount
	};
}