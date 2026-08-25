import { useQuery } from "@tanstack/react-query";
import { getOptionsPaymentDecision } from "../services/fund-expiration.service";

export const useGetPaymentOptions = (fundProcessId: number) => {
    
	const { data: listPaymentOptions, isFetching: isFetchingListPaymentOptions } = useQuery({
		queryKey: ['getListPaymentOptions', fundProcessId],
		queryFn: async () => {
			const raw = await getOptionsPaymentDecision(fundProcessId);
	
			return raw.data;
		},
		enabled: !!fundProcessId,
		initialData: []
	});

	return {
		listPaymentOptions,
		isFetchingListPaymentOptions
	};
}