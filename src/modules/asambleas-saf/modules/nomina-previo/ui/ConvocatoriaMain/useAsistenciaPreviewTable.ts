import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetAsistenciaPreview } from "../../hooks/useGetAsistenciaPreview";

export const useAsistenciaPreviewTable = () => {
    
    const { listAsistenciaPreview, isFetchingListAsistenciaPreview, totalElements, totalPages, 
        urlSearchPagParams, setUrlSearchPagParams} = useGetAsistenciaPreview();

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: listAsistenciaPreview,
        estimateSize: 200,
    });

    return {
        parentRef,
        virtualizer,
        isFetchingListAsistenciaPreview,
        listAsistenciaPreview,
        setUrlSearchPagParams,
        totalElements,
        totalPages,
        urlSearchPagParams
    };
}