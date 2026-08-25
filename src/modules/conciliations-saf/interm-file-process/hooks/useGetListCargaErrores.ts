import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { formatLoadedErrorFiles } from "../adapter/interm-file.adapter";
import { useFilterParamsErrorFiles } from "../store/useFilterParamsErrorFiles";
import { listLoadedErrorFiles } from "../services/interm-file-process.service";

export const useGetListCargaErrores = () => {
    const [totalElements, setTotalElements] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const urlParams = useFilterParamsErrorFiles((state) => state.urlParams);
    const setUrlParams = useFilterParamsErrorFiles((state) => state.setUrlParams);

    const { data: dataTable, isFetching: isFetchingDataTable } = useQuery({
        queryKey: ['getListErrorFiles', { urlParams }],
        queryFn: async () => {
            const raw = await listLoadedErrorFiles(urlParams);
            setTotalElements(raw.data.totalElements);
            setTotalPages(raw.data.totalPages);
            return formatLoadedErrorFiles(raw.data.content);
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
