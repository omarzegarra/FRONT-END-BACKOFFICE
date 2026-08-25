import { useQuery } from "@tanstack/react-query"
import { getContractsByDecision } from "../services/client-fundexp.service"

export const useGetContractsByDecision = (clientDecisionId: number) => {

    const { data: listContractsByDecision, isFetching: isFetchingContractsByDecision, refetch: refetchContractsByDecision } = useQuery({
        queryKey: ['getContractsByDecision', clientDecisionId],
        queryFn: async () => {
            const raw = await getContractsByDecision(clientDecisionId)
            return raw.data
        },
        enabled: !!clientDecisionId,
        initialData: []
    })

    return {
        listContractsByDecision,
        isFetchingContractsByDecision,
        refetchContractsByDecision,
    }
}
