import { useQuery } from "@tanstack/react-query";
import { getListAccountsFundExpByType } from "../services/fund-expiration.service";
import { formatToSelectAccountsByType } from "../adapter/fund-expiration.adapter";

export const useGetAccountsExpByType = (beneficiaryType: number) => {
    
	const { data: listAccountsFundExp, isFetching: isFetchingListAccountsFundExp } = useQuery({
		queryKey: ['getListAccountByType', beneficiaryType],
		queryFn: async () => {
			const raw = await getListAccountsFundExpByType(beneficiaryType);
			
			return formatToSelectAccountsByType(raw.data);
		},
		//enabled: true,
		initialData: []
	});

	return {
		listAccountsFundExp,
		isFetchingListAccountsFundExp
	};
}