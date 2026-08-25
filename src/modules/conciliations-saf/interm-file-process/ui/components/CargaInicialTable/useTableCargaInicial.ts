import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetListArchivosCargados } from "modules/conciliations-saf/interm-file-process/hooks/useGetListArchivosCargados";

export const useTableCargaInicial = () => {
    const { dataTable, isFetchingDataTable, setUrlParams, totalElements, totalPages, urlParams } = useGetListArchivosCargados();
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
