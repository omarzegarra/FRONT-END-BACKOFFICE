import { useQuery } from "@tanstack/react-query";
import { getNonWorkingDays } from "../services/fund-expiration.service";

export const useGetNonWorkingDays = (years: Number[]) => {

    const { data: listNonWorkingDays, isFetching: isFetchingListNonWorkDays } = useQuery({
        queryKey: ['getNonWorkingDays'],
        queryFn: async () => {
            const response = await getNonWorkingDays(years);
            return response.data;
        },
        enabled: true
    });

    return {
        listNonWorkingDays,
        isFetchingListNonWorkDays
    };
};