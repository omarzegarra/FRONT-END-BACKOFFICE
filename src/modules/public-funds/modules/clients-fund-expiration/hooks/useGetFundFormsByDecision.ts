import { useQuery } from "@tanstack/react-query"
import { getFundFormsByDecisionComercial } from "../services/client-fundexp.service"
import { useAuthStore } from "@global/store/auth/useAuthStore"

export const useGetFundFormsByDecision = (fundDecisionId: number) => {
    const user = useAuthStore((state) => state.user)

    const { data: listFundForms, isFetching: isFetchingFundForms } = useQuery({
        queryKey: ['getFundFormsByDecision', fundDecisionId],
        queryFn: async () => {
            const raw = await getFundFormsByDecisionComercial(fundDecisionId, user)
            return raw.data
        },
        enabled: !!fundDecisionId,
        initialData: []
    })

    return {
        listFundForms,
        isFetchingFundForms,
    }
}
