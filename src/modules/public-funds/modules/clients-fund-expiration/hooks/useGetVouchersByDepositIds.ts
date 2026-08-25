import { useQuery } from "@tanstack/react-query"
import { getVouchersByDepositIds } from "../services/client-fundexp.service"
import { IGetDepositsRequest } from "../interfaces/client-fundexp.interface"

export const useGetVouchersByDepositIds = (request: IGetDepositsRequest) => {

    const { data: listDeposits, isFetching: isFetchingListDeposits } = useQuery({
        queryKey: ['getVouchersByDepositIds', request],
        queryFn: async () => {
            const raw = await getVouchersByDepositIds(request)
            return raw.data ?? null
        },
        enabled: !!request && request.depositIds.length > 0 && !!request.fundCode,
        initialData: []
    })

    return {
        listDeposits,
        isFetchingListDeposits
    }
}
