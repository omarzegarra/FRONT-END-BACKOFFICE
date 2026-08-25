import { useState } from "react";
import { useFundExpirationContext } from "../provider/FundExpirationProvider";
import { useQuery } from "@tanstack/react-query";
import { getListAccountsFundExpiration } from "../services/fund-expiration.service";

export const useGetFundExpAccounts = () => {
    const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

	const { urlPagParamsAccounts, setUrlPagParamsAccounts} = useFundExpirationContext();

	const { data: listFundExpAccounts, isFetching: isFetchingListFundExpAccounts } = useQuery({
		queryKey: ['getListAccountsFundExp', urlPagParamsAccounts],
		queryFn: async () => {
			const raw = await getListAccountsFundExpiration(urlPagParamsAccounts);
			setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);

			return raw.data.content;
		},
		enabled: !!urlPagParamsAccounts,
		initialData: []
	});

	return {
		totalElements,
		totalPages,
		setUrlPagParamsAccounts,
		urlPagParamsAccounts,
		listFundExpAccounts,
		isFetchingListFundExpAccounts
	};
}