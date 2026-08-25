import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetDetailedList } from "modules/conciliations-saf/conciliation-cavali/hooks/useGetDetailedList";

export const useListaDetallada = () => {
    const { dataTable, isFetchingDataTable, setUrlParams, totalElements, totalPages, urlParams } = useGetDetailedList();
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
