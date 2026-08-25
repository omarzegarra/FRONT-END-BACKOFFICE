import { useState } from "react";
import { useAsistenciaPreviewContext } from "../provider/AsistenciaPreviewProvider";
import { useQuery } from "@tanstack/react-query";
import { getAsistenciaPreview } from "../service/asistencia-preview.service";

export const useGetAsistenciaPreview = () => {
    const [totalElements, setTotalElements] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const { asistenciaPrevFiltersBody, urlSearchPagParams, setUrlSearchPagParams, setListAsistenciaPrevTable } = useAsistenciaPreviewContext();

    const { data: listAsistenciaPreview, isFetching: isFetchingListAsistenciaPreview } = useQuery({
        queryKey: ['getAsistenciaPreview', asistenciaPrevFiltersBody, urlSearchPagParams],
        queryFn: async () => {  
            const raw = await getAsistenciaPreview(asistenciaPrevFiltersBody, urlSearchPagParams.page, urlSearchPagParams.size);
            setTotalElements(raw.data.totalElements);
			setTotalPages(raw.data.totalPages);
            setListAsistenciaPrevTable(raw.data.content)

            return raw.data.content;
        },
        enabled: !!asistenciaPrevFiltersBody && !!urlSearchPagParams,
        initialData: []
    });

    return {
        listAsistenciaPreview,
        isFetchingListAsistenciaPreview,
        totalElements,
        totalPages,
        urlSearchPagParams,
        setUrlSearchPagParams
    };
}