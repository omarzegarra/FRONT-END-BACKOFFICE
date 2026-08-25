import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useFundExpirationContext } from "../provider/FundExpirationProvider";
import { getListFundExpirationConfig } from "../services/fund-expiration.service";

export const useGetFundExpirationConfig = () => {
    const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

	const { fundExpBodyFilters, urlSearchPagParams, setUrlSearchPagParams} = useFundExpirationContext();

	const { data: listFundExpirationConfig, isFetching: isFetchingListFundExpConfig } = useQuery({
		queryKey: ['getListFundExpirationConfig', fundExpBodyFilters, urlSearchPagParams],
		queryFn: async () => {
			const raw = await getListFundExpirationConfig(fundExpBodyFilters, urlSearchPagParams);
			setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);

			return raw.data.content;
		},
		enabled: !!fundExpBodyFilters && !!urlSearchPagParams,
		initialData: []
	});

	return {
		totalElements,
		totalPages,
		setUrlSearchPagParams,
		urlSearchPagParams,
		listFundExpirationConfig,
		isFetchingListFundExpConfig
	};
}