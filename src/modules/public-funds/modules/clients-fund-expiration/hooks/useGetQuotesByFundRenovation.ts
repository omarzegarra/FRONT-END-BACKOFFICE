import { useQuery } from "@tanstack/react-query";
import { getAvailableQuotesByFund } from "../services/client-fundexp.service";

export const useGetQuotesByFundRenovation = (fundCode: string, invDate: string) => {
    
    const { data: fundAvailableQuotes, isFetching: isFetchingFundAvailableQuotes } = useQuery({
        queryKey: ['getFundAvailableQuotes', fundCode, invDate],
        queryFn: async () => {
            const raw = await getAvailableQuotesByFund(fundCode, invDate);
            return raw.data;
        },
        enabled: !!fundCode && !!invDate
    });

    return {
        fundAvailableQuotes,
        isFetchingFundAvailableQuotes
    };
}