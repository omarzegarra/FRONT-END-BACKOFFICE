import { useState } from "react";
import { useSetupFundContext } from "../provider/SetupFundProvider";
import { useQuery } from "@tanstack/react-query";
import { getListCommissionsFund } from "../service/setupfund.service";

export const useGetListCommissionFunds = () => {
    const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

    const { urlSearchPagParams2, regimeType, setUrlSearchPagParams2 } = useSetupFundContext();

	const { data: dataTable, isFetching: isFetchingDataTable } = useQuery({
		queryKey: ['getListCommissionsFund', urlSearchPagParams2, regimeType ],
		queryFn: async () => {
			const raw = await getListCommissionsFund(urlSearchPagParams2, regimeType);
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
		setUrlSearchPagParams2,
		urlSearchPagParams2,
		dataTable,
		isFetchingDataTable
	};
}