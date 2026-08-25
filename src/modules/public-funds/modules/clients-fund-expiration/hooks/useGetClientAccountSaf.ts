import { useQuery } from "@tanstack/react-query";
import { getClientAccountSaf } from "../services/client-fundexp.service";
import { toast } from "react-toastify";

export const useGetClientAccountSaf = (codSaf: number, currencyId: number, enabled = true) => {

    const { data: clientAccountSaf, isFetching: isFetchingClientAccountSaf } = useQuery({
        queryKey: ['getClientAccountSaf', codSaf, currencyId],
        queryFn: async () => {
            try {
                const raw = await getClientAccountSaf(codSaf, currencyId);
                const account = {
                    ...raw.data,
                    accountTypeId: String(raw.data.accountTypeId)
                };

                return account;
            } catch (error) {
                if (error?.status === 404) {
                    toast.error(error.message)
                    return null; // "no encontrado" es un resultado válido, no un error
                }

                throw error; // otros errores sí deben propagarse (y opcionalmente reintentar)    
            }

        },
        enabled: enabled && !!codSaf && !!currencyId,
        gcTime: 0,
        staleTime: 0
    });

    return {
        clientAccountSaf,
        isFetchingClientAccountSaf
    };
}