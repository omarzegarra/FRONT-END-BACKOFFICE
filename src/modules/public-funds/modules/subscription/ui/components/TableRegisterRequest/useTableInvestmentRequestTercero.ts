import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetListInvestmentRequestTercero } from "../../../hooks/useGetListInvestmentRequestTercero";

export const useTableInvestmentRequestTercero = () => {
    const { dataTable, isFetchingDataTable, setUrlParams, totalElements, totalPages, urlParams } = useGetListInvestmentRequestTercero();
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