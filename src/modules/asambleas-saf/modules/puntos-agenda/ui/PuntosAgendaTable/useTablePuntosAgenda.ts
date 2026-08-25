import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetListPuntosAgenda } from "../../hooks/useGetListPuntosAgenda";

export const useTablePuntosAgenda = () => {
    const { dataTable, isFetchingDataTable } = useGetListPuntosAgenda();
    const { parentRef, virtualizer } = useVirtualizedRows({
        items: dataTable,
        estimateSize: 200,
    });

    return {
        parentRef,
        virtualizer,
        isFetchingDataTable,
        dataTable,
    };
}
