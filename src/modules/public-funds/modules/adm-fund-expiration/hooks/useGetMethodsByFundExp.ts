import { useState } from "react";
import { useFundExpirationContext } from "../provider/FundExpirationProvider";
import { useQuery } from "@tanstack/react-query";
import { getListMethodsByFundExpiration } from "../services/fund-expiration.service";

export const useGetMethodsByFundExp = (fundProcessId: number) => {
    const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

	const { urlPagParamsMethods, setUrlPagParamsMethods } = useFundExpirationContext();

	const { data: listMethodsFundExp, isFetching: isFetchingListMethodsFundExp } = useQuery({
		queryKey: ['getListMethodsFundExp', fundProcessId, urlPagParamsMethods],
		queryFn: async () => {
			const raw = await getListMethodsByFundExpiration(fundProcessId, urlPagParamsMethods);
			setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);

			return raw.data.content;
		},
		enabled: !!urlPagParamsMethods,
		initialData: []
	});

	return {
		totalElements,
		totalPages,
		setUrlPagParamsMethods,
		urlPagParamsMethods,
		listMethodsFundExp,
		isFetchingListMethodsFundExp
	};
}