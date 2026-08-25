import { useQuery } from "@tanstack/react-query";
import { getBankAccountById } from "../services/fund-expiration.service";

export const useGetBankAccountById = (bankConfigId: number, enabled = true, typeCard: string) => {

    const { data: bankAccount, isFetching: isFetchingBankAccount } = useQuery({
        queryKey: ['getBankAccountById', bankConfigId, typeCard],
        queryFn: async () => {
            const raw = await getBankAccountById(bankConfigId);

            return raw.data;
        },
        enabled: enabled && !!bankConfigId && !!typeCard,
        staleTime: 0,   // siempre considera el dato desactualizado
        gcTime: 0
    });

    return {
        bankAccount,
        isFetchingBankAccount
    };
}