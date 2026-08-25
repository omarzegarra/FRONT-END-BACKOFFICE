import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetFondosAsambleas } from "../../hooks/useGetFondosAsambleas";
import { useGetQuorumBase } from "../../hooks/useGetQuorumBase";

export const useSetupTableAsamblea = () => {
    
    const { listFondosAsambleas, isFetchingListFondosAsambleas, totalElements, totalPages, urlSearchPagParams, setUrlSearchPagParams } = useGetFondosAsambleas();

    const { listQuorumBase} = useGetQuorumBase()

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: listFondosAsambleas,
        estimateSize: 200,
    });

    return {
        parentRef,
        virtualizer,
        isFetchingListFondosAsambleas,
        listFondosAsambleas,
        setUrlSearchPagParams,
        totalElements,
        totalPages,
        urlSearchPagParams,
        listQuorumBase
    };
}