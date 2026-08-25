import { useState } from "react";
import { useFundExpirationContext } from "../provider/FundExpirationProvider";
import { useQuery } from "@tanstack/react-query";
import { getListAvailableFundsRenovation } from "../services/fund-expiration.service";

export const useGetAvailableFundsRenov = (fundDecisionConfig: number) => {
    const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

	const { urlPagParamsAvaiFund, setUrlPagParamsAvaiFund} = useFundExpirationContext();

	const { data: listAvailableFunds, isFetching: isFetchingListAvailableFunds } = useQuery({
		queryKey: ['getListAvailableFundsRenov', urlPagParamsAvaiFund, fundDecisionConfig],
		queryFn: async () => {
			const raw = await getListAvailableFundsRenovation(fundDecisionConfig, urlPagParamsAvaiFund);
			setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);

			return raw.data.content;
		},
		enabled: !!urlPagParamsAvaiFund,
		initialData: []
	});

	return {
		totalElements,
		totalPages,
		setUrlPagParamsAvaiFund,
		urlPagParamsAvaiFund,
		listAvailableFunds,
		isFetchingListAvailableFunds
	};
}