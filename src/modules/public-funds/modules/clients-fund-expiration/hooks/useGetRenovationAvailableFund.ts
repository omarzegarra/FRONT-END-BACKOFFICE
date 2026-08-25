import { useQuery } from "@tanstack/react-query"
import { getOptionsByProcess, getRenovationSafAvailableFunds } from "../services/client-fundexp.service"
import { useAuthStore } from "@global/store/auth/useAuthStore"

export const useGetRenovationAvailableFund = (fundDecisionId: number) => {
    const user = useAuthStore((state) => state.user)

    const { data: listAvailableFunds, isFetching: isFetchingListAvailableFunds } = useQuery({
        queryKey: ['getAvailableFundsComercial', fundDecisionId],
        queryFn: async () => {
            const raw = await getRenovationSafAvailableFunds(fundDecisionId, user)
            return raw.data
        },
        enabled: !!fundDecisionId,
        initialData: []
    })

    return {
        listAvailableFunds,
        isFetchingListAvailableFunds
    }
}
