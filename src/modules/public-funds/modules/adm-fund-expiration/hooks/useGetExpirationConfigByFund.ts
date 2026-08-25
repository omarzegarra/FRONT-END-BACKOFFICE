import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useFundExpirationContext } from "../provider/FundExpirationProvider";
import { getFundExpirationConfigByFund } from "../services/fund-expiration.service";

export const useGetExpirationConfigByFund = (fundCode: Number) => {
    const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

	const { urlPagParamsFundExpConfig, setUrlPagParamsFundExpConfig} = useFundExpirationContext();

	const { data: listFundExpirationConfig, isFetching: isFetchingListFundExpConfig } = useQuery({
		queryKey: ['getExpirationConfigByFund', fundCode, urlPagParamsFundExpConfig],
		queryFn: async () => {
			const raw = await getFundExpirationConfigByFund(fundCode, urlPagParamsFundExpConfig);
			setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);

			return raw.data.content;
		},
		enabled: !!fundCode && !!urlPagParamsFundExpConfig,
		initialData: [],
	});

	return {
		totalElements,
		totalPages,
		setUrlPagParamsFundExpConfig,
		urlPagParamsFundExpConfig,
		listFundExpirationConfig,
		isFetchingListFundExpConfig
	};
}