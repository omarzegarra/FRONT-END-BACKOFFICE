import { useState } from "react";
import { useClientFundExpContext } from "../provider/ClientFundExpProvider";
import { getListClientFundExpiration } from "../services/client-fundexp.service";
import { useQuery } from "@tanstack/react-query";

export const useGetClientFundExpiration = () => {
    const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);

	const { mainViewPaginationParams, setMainViewPaginationParams, clientFundExpBodyFilters} = useClientFundExpContext();

	const { data: listClientFundExpiration, isFetching: isFetchingListClientFundExp } = useQuery({
		queryKey: ['getClientFundExpiration', clientFundExpBodyFilters, mainViewPaginationParams],
		queryFn: async () => {
			const raw = await getListClientFundExpiration(clientFundExpBodyFilters, mainViewPaginationParams);
			setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);

			return raw.data.content;
		},
		enabled: !!clientFundExpBodyFilters && !!mainViewPaginationParams,
		initialData: [],
	});

	return {
		totalElements,
		totalPages,
		setMainViewPaginationParams,
		mainViewPaginationParams,
		listClientFundExpiration,
		isFetchingListClientFundExp
	};
}