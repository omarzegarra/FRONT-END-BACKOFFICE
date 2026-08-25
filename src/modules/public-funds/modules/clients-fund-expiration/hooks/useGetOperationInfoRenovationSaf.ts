import { useQuery } from "@tanstack/react-query"
import { getCapitalInfoRenovationSaf } from "../services/client-fundexp.service"
import useDebounce from "./useDebounce"

export const useGetOperationInfoRenovationSaf = (renovationFundId: Number, amount: Number, enabled: boolean = true) => {

    const debouncedAmount = useDebounce(amount, 500)

    const { data: opeInfoRenovationSaf, isFetching: isFetchingOpeInfoRenovationSaf } = useQuery({
        queryKey: ['getAmountDecision', renovationFundId, debouncedAmount],
        queryFn: async () => {
            const raw = await getCapitalInfoRenovationSaf(renovationFundId, debouncedAmount)
            return raw.data ?? null
        },
        enabled: !!renovationFundId && !!debouncedAmount && enabled
    })

    return {
        opeInfoRenovationSaf,
        isFetchingOpeInfoRenovationSaf
    }
}
