import { useQuery } from "@tanstack/react-query"
import { getOptionsByProcess } from "../services/client-fundexp.service"
import { useAuthStore } from "@global/store/auth/useAuthStore"

export const useGetOptionsByProcess = (fundProcessId: number, optionType: string) => {
    const user = useAuthStore((state) => state.user)

    const { data: listOptionsByProcess, isFetching: isFetchingOptionsByProcess } = useQuery({
        queryKey: ['getOptionsByProcess', fundProcessId, optionType],
        queryFn: async () => {
            const raw = await getOptionsByProcess(fundProcessId, user, optionType)
            return raw.data
        },
        enabled: !!fundProcessId && !!optionType,
        initialData: []
    })

    return {
        listOptionsByProcess,
        isFetchingOptionsByProcess,
    }
}
