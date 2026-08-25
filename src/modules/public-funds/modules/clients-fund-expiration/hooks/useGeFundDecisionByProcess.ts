import { useQuery } from "@tanstack/react-query";
import { getListDecisionsByFundExpiration } from "../../adm-fund-expiration/services/fund-expiration.service";
import { INITIAL_VALUES_PAGINATION } from "modules/public-funds/const";

export const useGetDecisionsByFundExp = (fundProcessId: number) => {
    
    const { data: listDecisionFundExp, isFetching: isFetchingListDecisionFundExp } = useQuery({
        queryKey: ['getDecisionByProcessComercial', fundProcessId],
        queryFn: async () => {
            const raw = await getListDecisionsByFundExpiration(fundProcessId, INITIAL_VALUES_PAGINATION);
            return raw.data.content;
        },
        enabled: !!fundProcessId,
        initialData: []
    });

    return {
        listDecisionFundExp,
        isFetchingListDecisionFundExp
    };
}