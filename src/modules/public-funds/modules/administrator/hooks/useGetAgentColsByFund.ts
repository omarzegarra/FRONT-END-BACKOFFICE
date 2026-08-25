import { useQuery } from "@tanstack/react-query";
import { getAgentColsByFund, getListCommissionsFund } from "../service/setupfund.service";
import { formatAgentColocByFund } from "../adapter/setup-fund.adapter";

export const useGetAgentColsByFund = (fundCodes: number[]) => {

	const { data: agentColsByFund, isFetching: isFetchingAgentColsByFund } = useQuery({
		queryKey: ['getAgentColsByFund', fundCodes ],
		queryFn: async () => {
			const raw = await getAgentColsByFund(fundCodes);
			return formatAgentColocByFund(raw.data);
		},
		enabled: !!fundCodes && fundCodes.length !== 0
	});

	return {
        agentColsByFund,
        isFetchingAgentColsByFund
    };
}