import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetListClientes } from "../../hooks/useGetListClientes";

export const useTableClientes = () => {
    const { dataTable, isFetchingDataTable, totalElements, totalPages, urlParams, setUrlParams } = useGetListClientes();
    const { parentRef, virtualizer } = useVirtualizedRows({
        items: dataTable,
        estimateSize: 200,
    });

    return {
        totalElements,
        totalPages,
        urlParams,
        setUrlParams,
        parentRef,
        virtualizer,
        isFetchingDataTable,
        dataTable,
    };
}
