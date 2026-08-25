import { useState } from "react";
import { useFilterParamsSubscriptionFund } from "../store/useFilterParamsSubscriptionFund";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useQuery } from "@tanstack/react-query";
import { getListSubscriptionsTercero } from "../services/subscription.service";
import { formatPublicFundSubscriptionAdapter } from "../adapter/subscription-request";

export const useGetListInvestmentRequestTercero = () => {
    const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

	const urlParams = useFilterParamsSubscriptionFund((state) => state.urlParams);
	const bodyRequest = useFilterParamsSubscriptionFund((state) => state.bodyRequest);
	const setUrlParams = useFilterParamsSubscriptionFund((state) => state.setUrlParams);
	const userCode = useAuthStore((state) => state.code);

	const { data: dataTable, isFetching: isFetchingDataTable } = useQuery({
		queryKey: ['getListSubscriptionsTercero', { urlParams, bodyRequest }, userCode],
		queryFn: async () => {
			const raw = await getListSubscriptionsTercero(urlParams, {
				...bodyRequest,
				codusu: userCode
			});
			setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);
			return formatPublicFundSubscriptionAdapter(raw.data.content);
		},
		enabled: !!userCode,
		initialData: [],
	});

	return {
		totalElements,
		totalPages,
		setUrlParams,
		urlParams,
		dataTable,
		isFetchingDataTable
	};
}