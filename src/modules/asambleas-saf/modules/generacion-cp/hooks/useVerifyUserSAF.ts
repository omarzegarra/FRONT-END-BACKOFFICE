import { useQuery } from "@tanstack/react-query";
import { verifyColaboradorSAF } from "../service/generador-cp.service";
import { useAuthStore } from "@global/store/auth/useAuthStore";

export const useVerifyUserSAF = () => {
    
    const user = useAuthStore((state) => state.user);

    const { data: isUserSAF } = useQuery({
        queryKey: ['verifyUserSAF'],
        queryFn: async () => {
            const raw = await verifyColaboradorSAF(user);
            
            return raw.data;
        },
        enabled: !!user,
        initialData: ''
    });

    return {
        isUserSAF
    };
}