import { useAuthStore } from "@global/store/auth/useAuthStore";
import { useQuery } from "@tanstack/react-query";
import { getPermToExport } from "../services/subscription.service";

export const useVerifyPermisosExportar = () => {
    const { user } = useAuthStore();
    const { data: permExport } = useQuery({
        queryKey: ['saf-verify-perms-export', user],
        queryFn: async () => {
            const { data } = await getPermToExport(user);
            return data;
        },
        initialData: null,
        enabled: !!user
    });

    return {
        permExport
    };
}
