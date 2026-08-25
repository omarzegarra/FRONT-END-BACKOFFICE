import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetRegistrantesAsamblea } from "../../hooks/useGetRegistrantesAsamblea";

export const useAsambleaRegistrantesTable = () => {
    
    const { listRegistrantesAsam, isFetchingListRegistrantesAsam, totalElements, totalPages, 
        urlSearchPagParams, setUrlSearchPagParams} = useGetRegistrantesAsamblea();

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: listRegistrantesAsam,
        estimateSize: 200,
    });

    return {
        parentRef,
        virtualizer,
        isFetchingListRegistrantesAsam,
        listRegistrantesAsam,
        setUrlSearchPagParams,
        totalElements,
        totalPages,
        urlSearchPagParams
    };
}