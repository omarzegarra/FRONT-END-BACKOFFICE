import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetListCommissionFunds } from "../../../hooks/useGetListCommissionFunds";

export const useSetupCommissionTable = () => {
    
    const { dataTable, isFetchingDataTable, urlSearchPagParams2, totalElements, totalPages, setUrlSearchPagParams2 } = useGetListCommissionFunds();
    const { parentRef, virtualizer } = useVirtualizedRows({
        items: dataTable,
        estimateSize: 200,
    });

    return {
        parentRef,
        virtualizer,
        isFetchingDataTable,
        dataTable,
        setUrlSearchPagParams2,
        totalElements,
        totalPages,
        urlSearchPagParams2
    };
}