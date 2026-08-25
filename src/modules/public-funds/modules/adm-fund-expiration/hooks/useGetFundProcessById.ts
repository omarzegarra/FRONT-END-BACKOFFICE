import { useQuery } from "@tanstack/react-query";
import { getFundProcessConfig } from "../services/fund-expiration.service";

export const useGetFundProcessById = (fundProcessId: string) => {

    const { data: fundProcessConfig, isFetching: isFetchingFundProcessConfig } = useQuery({
        queryKey: ['getFundProcessById', fundProcessId],
        queryFn: async () => {
            const raw = await getFundProcessConfig(fundProcessId);
            return raw.data;
        },
        enabled: !!fundProcessId
    });

    return {
        fundProcessConfig,
        isFetchingFundProcessConfig
    };
}
