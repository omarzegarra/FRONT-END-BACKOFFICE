import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetGestionConvocatoria } from "../../hooks/useGetGestionConvocatoria";

export const useConvocatoriaTable = () => {
    
    const { listGestionConv, isFetchingListGestionConv, totalElements, totalPages, 
        urlSearchPagParams, setUrlSearchPagParams} = useGetGestionConvocatoria();

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: listGestionConv,
        estimateSize: 200,
    });


    return {
        parentRef,
        virtualizer,
        isFetchingListGestionConv,
        listGestionConv,
        setUrlSearchPagParams,
        totalElements,
        totalPages,
        urlSearchPagParams
    };
}