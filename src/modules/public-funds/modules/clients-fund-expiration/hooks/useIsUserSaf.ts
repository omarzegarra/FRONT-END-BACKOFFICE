import { useQuery } from "@tanstack/react-query"
import { useAuthStore } from "@global/store/auth/useAuthStore"
import { isUserSaf } from "../services/client-fundexp.service"

export const useIsUserSaf = () => {

    const user = useAuthStore((state) => state.user)

    const { data: isSafUser, isFetching: isFetchingIsUser } = useQuery({
        queryKey: ['isUser', user],
        queryFn: async () => {
            const raw = await isUserSaf(user)
            return raw.data
        },
        enabled: !!user,
        initialData: false,
    })

    return {
        isSafUser,
        isFetchingIsUser,
    }
}
