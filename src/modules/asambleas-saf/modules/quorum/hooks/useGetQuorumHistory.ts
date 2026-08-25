import { useQuery } from "@tanstack/react-query"
import { useQuorumContext } from "../provider/QuorumProvider"
import { getQuorumHistory } from "../service/quorum.service";
import { useState } from "react";

export const useGetQuorumHistory = () => {
    const [totalElements, setTotalElements] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const { quorumFilterBody, urlSearchPagParams, setUrlSearchPagParams } = useQuorumContext();

    const { data: listQuorumHistory, isFetching: isFetchingQuorum } = useQuery({
        queryKey: ['getQuorumHistory', quorumFilterBody, urlSearchPagParams],
        queryFn: async () => {
            const response = await getQuorumHistory(quorumFilterBody, urlSearchPagParams.page, urlSearchPagParams.size)
            setTotalElements(response.data.totalElements);
            setTotalPages(response.data.totalPages);

            return response.data.content;
        },
        enabled: !!quorumFilterBody && !!urlSearchPagParams,
        initialData: []
    })

    return {
        totalElements,
        totalPages,
        isFetchingQuorum,
        listQuorumHistory,
        urlSearchPagParams,
        setUrlSearchPagParams
    }
}