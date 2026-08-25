import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetListCargaErrores } from "modules/conciliations-saf/interm-file-process/hooks/useGetListCargaErrores";

export const useTableCargaErrors = () => {
   const { dataTable, isFetchingDataTable, setUrlParams, totalElements, totalPages, urlParams } = useGetListCargaErrores();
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
