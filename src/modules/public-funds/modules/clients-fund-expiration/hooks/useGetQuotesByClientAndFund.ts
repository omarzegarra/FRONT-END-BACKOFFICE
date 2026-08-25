import { useQuery } from "@tanstack/react-query";
import { getQuotesByClientAndFund } from "../services/client-fundexp.service";
import { IClientQuotesRequest } from "../interfaces/client-fundexp.interface";

export const useGetQuotesByClientAndFund = (request: IClientQuotesRequest, enabled = true) => {

    const { data: clientQuotes, isFetching: isFetchingClientQuotes } = useQuery({
        queryKey: ['getQuotesByClientAndFund', request.codsaf, request.fundCode, request.payrollDate],
        queryFn: async () => {
            const raw = await getQuotesByClientAndFund(request);
            return raw.data;
        },
        enabled: enabled && !!request.codsaf && !!request.fundCode && !!request.payrollDate,
        initialData: null,
        gcTime: 0,
        staleTime: 0
    });

    return {
        clientQuotes,
        isFetchingClientQuotes
    };
}
