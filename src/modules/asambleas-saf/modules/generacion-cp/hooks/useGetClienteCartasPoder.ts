import { useState } from "react";
import { useGeneradorCPContext } from "../provider/GenCartaPoderProvider";
import { useQuery } from "@tanstack/react-query";
import { getClienteCartaPoder } from "../service/generador-cp.service";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useGetClienteCartasPoder = () => {
    const [totalElements, setTotalElements] = useState(0);
	const [totalPages, setTotalPages] = useState(0);
	const user = useAuthStore((state) => state.user);

    const { generadorCPFiltersBody, urlSearchPagParams, setUrlSearchPagParams, setListCPoderTable } = useGeneradorCPContext();

	const { data: listClienteCartasPoder, isFetching: isFetchingListClientesCP } = useQuery({
		queryKey: ['getClientesCartaPoder', generadorCPFiltersBody, urlSearchPagParams],
		queryFn: async () => {
			const raw = await getClienteCartaPoder(generadorCPFiltersBody, user, urlSearchPagParams.page, urlSearchPagParams.size);
			setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);
			setListCPoderTable(raw.data.content)
            
            return raw.data.content;
		},
		enabled: !!generadorCPFiltersBody && !!urlSearchPagParams && !!user,
        initialData: []
	});

	return {
		listClienteCartasPoder,
		isFetchingListClientesCP,
        totalElements,
        totalPages,
		urlSearchPagParams,
		setUrlSearchPagParams
	};
}