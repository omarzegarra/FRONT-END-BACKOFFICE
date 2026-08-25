import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useState } from "react";
import { useSetupFundContext } from "../provider/SetupFundProvider";
import { useQuery } from "@tanstack/react-query";
import { getListGenConfigFund } from "../service/setupfund.service";

export const useGetListGenConfigFunds = () => {
    const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);
    const { urlSearchPagParams, regimeType, setUrlSearchPagParams } = useSetupFundContext();
	
	const { data: dataTable, isFetching: isFetchingDataTable, refetch } = useQuery({
		queryKey: ['getListGenConfigFund', urlSearchPagParams, regimeType ],
		queryFn: async () => {
			const raw = await getListGenConfigFund(urlSearchPagParams, regimeType);
			setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);
			//return formatGenConfigRespView(raw.data.content);
			return raw.data.content;
		},
		enabled: !!regimeType,
		initialData: [],
		//refetchOnMount: false,
  		//refetchOnWindowFocus: false
	});

	return {
		totalElements,
		totalPages,
		setUrlSearchPagParams,
		urlSearchPagParams,
		dataTable,
		isFetchingDataTable,
		refetch
	};
}