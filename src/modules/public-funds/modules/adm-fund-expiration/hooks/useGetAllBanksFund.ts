import { useQuery } from "@tanstack/react-query";
import { getListBanksFunds } from "../services/fund-expiration.service";
import { formatToSelectBanks } from "../adapter/fund-expiration.adapter";

export const useGetAllBanksFund = () => {
    
	const { data: listBanksFund, isFetching: isFetchingListBanksFund } = useQuery({
		queryKey: ['getListBanksFund'],
		queryFn: async () => {
			const raw = await getListBanksFunds();
			return formatToSelectBanks(raw.data);
		},
		enabled: true,
		initialData: []
	});

	return {
		listBanksFund,
		isFetchingListBanksFund
	};
}