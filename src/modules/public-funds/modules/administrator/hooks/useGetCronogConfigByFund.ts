import { useQuery } from "@tanstack/react-query";
import { getAgentColsByFund, getCronogConfigByFund, getListCommissionsFund } from "../service/setupfund.service";
import { formatCronoConfigByFund } from "../adapter/setup-fund.adapter";

export const useGetCronogConfigByFund = (fundCodes: number[]) => {

	const { data: cronoConfigFund, isFetching: isFetchingCronoConfigFund } = useQuery({
		queryKey: ['getCronogConfigByFund', fundCodes ],
		queryFn: async () => {
			const raw = await getCronogConfigByFund(fundCodes);
			return formatCronoConfigByFund(raw.data);
		},
		enabled: !!fundCodes && fundCodes.length !== 0
	});

	return {
        cronoConfigFund,
        isFetchingCronoConfigFund
    };
}