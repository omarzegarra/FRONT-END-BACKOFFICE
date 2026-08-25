import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetListInvestmentRequest } from "../../../hooks/useGetListInvestmentRequestPropio";

export const useTableInvestmentRequestPropio = () => {
    const { dataTable, isFetchingDataTable, setUrlParams, totalElements, totalPages, urlParams } = useGetListInvestmentRequest();
    const { parentRef, virtualizer } = useVirtualizedRows({
        items: dataTable,
        estimateSize: 200,
    });

    return {
        parentRef,
        virtualizer,
        isFetchingDataTable,
        dataTable,
        setUrlParams,
        totalElements,
        totalPages,
        urlParams
    };
}