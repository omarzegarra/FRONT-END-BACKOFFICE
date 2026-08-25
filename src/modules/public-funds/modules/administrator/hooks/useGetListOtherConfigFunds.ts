import { useState } from "react";
import { useSetupFundContext } from "../provider/SetupFundProvider";
import { useQuery } from "@tanstack/react-query";
import { getListOtherConfigsFund } from "../service/setupfund.service";
import { IOtherConfigResp } from "../interface/setup-fund.interface";

export const useGetListOtherConfigFunds = () => {
    const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

    const { urlSearchPagParams3, regimeType, setUrlSearchPagParams3 } = useSetupFundContext();

	const { data: dataTable, isFetching: isFetchingDataTable } = useQuery({
		queryKey: ['getListOtherConfigsFund', urlSearchPagParams3, regimeType ],
		queryFn: async () => {
			const raw = await getListOtherConfigsFund(urlSearchPagParams3, regimeType);
			setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);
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
		setUrlSearchPagParams3,
		urlSearchPagParams3,
		dataTable,
		isFetchingDataTable
	};
}