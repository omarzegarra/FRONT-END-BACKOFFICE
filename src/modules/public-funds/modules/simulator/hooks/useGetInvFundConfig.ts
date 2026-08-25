import { useQuery } from "@tanstack/react-query";
import { getInvFundConfig } from "../services/simulator.service";

export const useGetInvFundConfig = (fundCode: string) => {

	const { data: fundConfig, isFetching: isFetchingInvFundConfig } = useQuery({
		queryKey: ['saf-simulator-fundconfig', fundCode ],
		queryFn: async () => {
			const raw = await getInvFundConfig(fundCode);

			return raw.data;
		},
		enabled: !!fundCode
	});

	return {
		fundConfig,
		isFetchingInvFundConfig
	};
};