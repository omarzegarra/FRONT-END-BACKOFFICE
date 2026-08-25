import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetQuorumHistory } from "../../hooks/useGetQuorumHistory";

export const useQuorumTable = () => {

    const { listQuorumHistory, isFetchingQuorum, totalElements, totalPages, urlSearchPagParams, setUrlSearchPagParams } = useGetQuorumHistory();

    const { parentRef, virtualizer } = useVirtualizedRows({
            items: listQuorumHistory,
            estimateSize: 200,
    });
    
    return {
        isFetchingQuorum,
        totalElements,
        totalPages,
        parentRef,
        virtualizer,
        urlSearchPagParams,
        setUrlSearchPagParams,
        listQuorumHistory
    }
}