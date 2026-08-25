import { useQuery } from "@tanstack/react-query"
import { getGenConfigByFund } from "../service/setupfund.service";
import { toast } from "react-toastify";

export const useGetGenConfByFund = (fundCode: string) => {

    const { data: genConfigFund, isFetching: isFetchingGenConfigFund, refetch: refetchGetGenConfig } = useQuery({
        queryKey: ['getGenConfigByFund', fundCode],
        queryFn: async () => {
            const raw = await getGenConfigByFund(fundCode);
            
            return raw.data
        },
        enabled: false
    });

    return {
        genConfigFund,
        isFetchingGenConfigFund,
        refetchGetGenConfig
    }
}