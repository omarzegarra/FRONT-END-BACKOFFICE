import { useState } from "react";
import { useAsambleaRegistrantesContext } from "../provider/AsambleaRegistrantesProvider";
import { useQuery } from "@tanstack/react-query";
import { getRegistrantesByConvocatoria } from "../service/asistentes.service";

export const useGetRegistrantesAsamblea = () => {
    const [totalElements, setTotalElements] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const { registrantesFiltersBody, urlSearchPagParams, setUrlSearchPagParams, setListRegistrantesTable } = useAsambleaRegistrantesContext();

    const { data: listRegistrantesAsam, isFetching: isFetchingListRegistrantesAsam } = useQuery({
        queryKey: ['getRegistrantesAsamblea', registrantesFiltersBody, urlSearchPagParams],
        queryFn: async () => {  
            const raw = await getRegistrantesByConvocatoria(registrantesFiltersBody, urlSearchPagParams.page, urlSearchPagParams.size);
            setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);
            setListRegistrantesTable(raw.data.content)

            return raw.data.content;
        },
        enabled: !!registrantesFiltersBody && !!urlSearchPagParams,
        initialData: []
    });

    return {
        listRegistrantesAsam,
        isFetchingListRegistrantesAsam,
        totalElements,
        totalPages,
        urlSearchPagParams,
        setUrlSearchPagParams
    };
}