import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { formatSummaryResult } from "../adapter/conciliation-cavali.adapter";
import { useFilterParamsSummaryList } from "../store/useFilterParamsSummaryList";
import { listSummaryResultConciliation } from "../services/conciliation-cavali.service";
import { useFilterParamDiff } from "../store/useFilterParamDiff";

export const useGetSummaryList = () => {
    const [totalElements, setTotalElements] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const urlParams = useFilterParamsSummaryList((state) => state.urlParams);
    const setUrlParams = useFilterParamsSummaryList((state) => state.setUrlParams);
    const summaryFilterDiff = useFilterParamDiff((state) => state.filterResumidoCheck);

    const { data: dataTable, isFetching: isFetchingDataTable } = useQuery({
        queryKey: ['getConciliationsSummaryList', { urlParams, summaryFilterDiff }],
        queryFn: async () => {
            const raw = await listSummaryResultConciliation(urlParams, summaryFilterDiff);
            setTotalElements(raw.data.totalElements);
            setTotalPages(raw.data.totalPages);
            return formatSummaryResult(raw.data.content);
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
