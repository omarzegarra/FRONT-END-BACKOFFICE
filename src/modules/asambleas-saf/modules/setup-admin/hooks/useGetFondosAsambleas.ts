import { useQuery } from "@tanstack/react-query";
import { IAsambleaFiltersReq, IPaginationParams } from "../interface/setup-asamblea.interface";
import { getFondosConAsambleas } from "../service/setup-asamblea.service";
import { useSetupAsambleaContext } from "../provider/SetupAsambleaProvider";
import { useState } from "react";

export const useGetFondosAsambleas = () => {
    const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);
    const { asambleaFilterBody, urlSearchPagParams, setUrlSearchPagParams } = useSetupAsambleaContext();

	const { data: listFondosAsambleas, isFetching: isFetchingListFondosAsambleas, refetch: refetchFondosAsambleas } = useQuery({
		queryKey: ['getFondosAsambleas', asambleaFilterBody, urlSearchPagParams],
		queryFn: async () => {
			const raw = await getFondosConAsambleas(asambleaFilterBody, urlSearchPagParams.page, urlSearchPagParams.size);
			setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);
            
            return raw.data.content;
		},
		enabled: !!asambleaFilterBody && !!urlSearchPagParams,
        initialData: []
	});

	return {
		listFondosAsambleas,
		isFetchingListFondosAsambleas,
        refetchFondosAsambleas,
        totalElements,
        totalPages,
		urlSearchPagParams,
		setUrlSearchPagParams
	};
}