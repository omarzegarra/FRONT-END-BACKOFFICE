import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetSummaryList } from "modules/conciliations-saf/conciliation-cavali/hooks/useGetSummaryList";

export const useListaResumida = () => {
    const { dataTable, isFetchingDataTable, setUrlParams, totalElements, totalPages, urlParams } = useGetSummaryList();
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
