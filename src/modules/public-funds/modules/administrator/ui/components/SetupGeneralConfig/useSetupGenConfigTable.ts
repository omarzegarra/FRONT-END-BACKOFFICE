import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetListGenConfigFunds } from "../../../hooks/useGetListGenConfigFunds";

export const useSetupGenConfigTable = () => {
    
    const { dataTable, isFetchingDataTable, urlSearchPagParams, totalElements, totalPages, setUrlSearchPagParams } = useGetListGenConfigFunds();
    const { parentRef, virtualizer } = useVirtualizedRows({
        items: dataTable,
        estimateSize: 200,
    });

    return {
        parentRef,
        virtualizer,
        isFetchingDataTable,
        dataTable,
        setUrlSearchPagParams,
        totalElements,
        totalPages,
        urlSearchPagParams
    };
}