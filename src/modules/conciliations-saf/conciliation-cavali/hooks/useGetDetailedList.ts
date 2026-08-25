import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { useFilterParamsDetailedList } from "../store/useFilterParamsDetailedList";
import { listDetailedResultConciliation } from "../services/conciliation-cavali.service";
import { formatDetailedResult } from "../adapter/conciliation-cavali.adapter";
import { useFilterParamDiff } from "../store/useFilterParamDiff";

export const useGetDetailedList = () => {
    const [totalElements, setTotalElements] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const urlParams = useFilterParamsDetailedList((state) => state.urlParams);
    const setUrlParams = useFilterParamsDetailedList((state) => state.setUrlParams);
    const detailedFilterDiff = useFilterParamDiff((state) => state.filterDetalladoCheck);

    const { data: dataTable, isFetching: isFetchingDataTable } = useQuery({
        queryKey: ['getConciliationsDetailedList', { urlParams, detailedFilterDiff }],
        queryFn: async () => {
            const raw = await listDetailedResultConciliation(urlParams, detailedFilterDiff);
            setTotalElements(raw.data.totalElements);
            setTotalPages(raw.data.totalPages);
            return formatDetailedResult(raw.data.content);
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
