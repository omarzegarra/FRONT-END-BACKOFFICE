import { useQuery } from "@tanstack/react-query";
import { getAccountsByFund } from "../services/fund-expiration.service";
import { formatToSelectAccountsFunds } from "../adapter/fund-expiration.adapter";

export const useGetAccountsByFund = (fundCode: number) => {

	const { data: listAccountsByFund, isFetching: isFetchingListAccountsByFund } = useQuery({
		queryKey: ['getListAccountsByFund', fundCode],
		queryFn: async () => {
			const raw = await getAccountsByFund(fundCode);
			return formatToSelectAccountsFunds(raw.data);
		},
		enabled: !!fundCode,
		initialData: []
	});

	return {
		listAccountsByFund,
		isFetchingListAccountsByFund
	};
}