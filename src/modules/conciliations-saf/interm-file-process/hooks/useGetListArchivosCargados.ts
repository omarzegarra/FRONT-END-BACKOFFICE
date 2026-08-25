import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useFilterParamsLoadedFiles } from "../store/useFilterParamsLoadedFiles";
import { listLoadedFiles } from "../services/interm-file-process.service";
import { formatLoadedFilesAdapter } from "../adapter/interm-file.adapter";

export const useGetListArchivosCargados = () => {
    const [totalElements, setTotalElements] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const urlParams = useFilterParamsLoadedFiles((state) => state.urlParams);
    const setUrlParams = useFilterParamsLoadedFiles((state) => state.setUrlParams);

    const { data: dataTable, isFetching: isFetchingDataTable } = useQuery({
        queryKey: ['getListLoadedFiles', { urlParams }],
        queryFn: async () => {
            const raw = await listLoadedFiles(urlParams);
            setTotalElements(raw.data.totalElements);
            setTotalPages(raw.data.totalPages);
            return formatLoadedFilesAdapter(raw.data.content);
        },
        initialData: [],
    });

    return {
        totalElements,
        totalPages,
        setUrlParams,
        urlParams,
        dataTable,
        isFetchingDataTable
    };
}
