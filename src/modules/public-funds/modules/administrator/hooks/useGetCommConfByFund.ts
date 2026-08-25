import { useQuery } from "@tanstack/react-query";
import { getCommissionConfByFund } from "../service/setupfund.service";

export const useGetCommConfByFund = (fundCode: string) => {

    const { data: commConfigFund, isFetching: isFetchingCommConfigFund, refetch: refetchGetCommConfig } = useQuery({
        queryKey: ['getCommissionConfByFund', fundCode],
        queryFn: async () => {
            const raw = await getCommissionConfByFund(fundCode);
            
            return raw.data
        },
        enabled: false
    });

    return {
        commConfigFund,
        isFetchingCommConfigFund,
        refetchGetCommConfig
    }
}