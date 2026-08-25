import { useQuery } from "@tanstack/react-query";
import { getAvailableFunds, getNonWorkingDays } from "../services/fund-expiration.service";
import { formatToSelectFundsAvailable } from "../adapter/fund-expiration.adapter";

export const useGetAvailableFunds = () => {

    const { data: listAvailableFunds, isFetching: isFetchingListAvailableFunds } = useQuery({
        queryKey: ['getAvailableFundsOpt'],
        queryFn: async () => {
            const response = await getAvailableFunds();
            return formatToSelectFundsAvailable(response.data);
        },
        enabled: true,
        initialData: []
    });

    return {
        listAvailableFunds,
        isFetchingListAvailableFunds
    };
};