import { useQuery } from "@tanstack/react-query";
import { getAccountForDeposits } from "../services/client-fundexp.service";
import { formatToSelectAccountBank } from "../../adm-fund-expiration/adapter/fund-expiration.adapter";

export const useGetAccountForDeposits = (fundCode: number) => {

    const { data: listAccountsByFund, isFetching: isFetchingListAccountsByFund } = useQuery({
        queryKey: ['getAccountForDeposits', fundCode],
        queryFn: async () => {
            const raw = await getAccountForDeposits(fundCode);
            return formatToSelectAccountBank(raw.data);
        },
        enabled: !!fundCode,
        initialData: []
    });

    return {
        listAccountsByFund,
        isFetchingListAccountsByFund
    };
}