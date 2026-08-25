import { useQuery } from "@tanstack/react-query"
import { getDepositFormTypes } from "../services/client-fundexp.service"
import { formatToDepositMethodOptions } from "../adapter/client-fundexp.adapter"

export const useGetDepositFormTypes = () => {

    const { data: listDepositFormTypes, isFetching: isFetchingDepositFormTypes } = useQuery({
        queryKey: ['getDepositFormTypes'],
        queryFn: async () => {
            const raw = await getDepositFormTypes()
            return formatToDepositMethodOptions(raw.data) ?? []
        },
        initialData: []
    })

    return {
        listDepositFormTypes,
        isFetchingDepositFormTypes
    }
}
