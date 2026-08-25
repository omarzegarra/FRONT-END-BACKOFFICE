import { useQuery } from "@tanstack/react-query"
import { getCapitalInfoDecision } from "../services/client-fundexp.service"
import useDebounce from "./useDebounce"

export const useGetAmountDecisionInfo = (fundProcessId: Number, amount: Number, enabled: boolean) => {

    const debouncedAmount = useDebounce(amount, 500)

    const { data: opeInfoExpansion, isFetching: isFetchingOpeInfoExpansion } = useQuery({
        queryKey: ['getAmountDecision', fundProcessId, debouncedAmount],
        queryFn: async () => {
            const raw = await getCapitalInfoDecision(fundProcessId, debouncedAmount)
            return raw.data
        },
        enabled: !!fundProcessId && !!debouncedAmount && enabled
    })

    return {
        opeInfoExpansion,
        isFetchingOpeInfoExpansion,
    }
}
