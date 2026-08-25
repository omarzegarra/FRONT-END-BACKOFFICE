import { useState } from "react";
import { useConvocatoriaContext } from "../provider/ConvocatoriaProvider";
import { useQuery } from "@tanstack/react-query";
import { getGestionConvocatoria } from "../service/convocatoria.service";

export const useGetGestionConvocatoria = () => {
    const [totalElements, setTotalElements] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const { gestionConvFiltersBody, urlSearchPagParams, setUrlSearchPagParams, setListGestionConvTable } = useConvocatoriaContext();

    const { data: listGestionConv, isFetching: isFetchingListGestionConv } = useQuery({
        queryKey: ['getGestionConv', gestionConvFiltersBody, urlSearchPagParams],
        queryFn: async () => {
            const raw = await getGestionConvocatoria(urlSearchPagParams.page, urlSearchPagParams.size, gestionConvFiltersBody);
            setTotalElements(raw.data.totalElements);
            setTotalPages(raw.data.totalPages);
            setListGestionConvTable(raw.data.content)
            
            return raw.data.content;
        },
        enabled: !!gestionConvFiltersBody && gestionConvFiltersBody.fecAvisoConv !== '' && !!urlSearchPagParams,
        initialData: []
    });

    return {
        listGestionConv,
        isFetchingListGestionConv,
        totalElements,
        totalPages,
        urlSearchPagParams,
        setUrlSearchPagParams
    };
}