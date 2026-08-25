import { useState } from "react";
import { useFundExpirationContext } from "../provider/FundExpirationProvider";
import { useQuery } from "@tanstack/react-query";
import { getListDecisionsByFundExpiration } from "../services/fund-expiration.service";

export const useGetDecisionsByFundExp = (fundProcessId: number) => {
    const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

	const { urlPagParamsDecisions, setUrlPagParamsDecisions } = useFundExpirationContext();

	const { data: listDecisionFundExp, isFetching: isFetchingListDecisionFundExp } = useQuery({
		queryKey: ['getListDecisionFundExp', fundProcessId, urlPagParamsDecisions],
		queryFn: async () => {
			const raw = await getListDecisionsByFundExpiration(fundProcessId, urlPagParamsDecisions);
			setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);

			return raw.data.content;
		},
		enabled: !!urlPagParamsDecisions,
		initialData: []
	});

	return {
		totalElements,
		totalPages,
		setUrlPagParamsDecisions,
		urlPagParamsDecisions,
		listDecisionFundExp,
		isFetchingListDecisionFundExp
	};
}