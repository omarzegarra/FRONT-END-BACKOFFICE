import { useQuery } from "@tanstack/react-query";
import { formatListFundAgendaAdapter } from "../adapter/puntos-agenda";
import { getListConfiguredFunds } from "../service/puntos-agenda.service";


export const useGetListConfiguredFunds = (year: string, search: string) => {
    const { data: fundList, isFetching: isFetchingFundList } = useQuery({
        queryKey: ['saf-list-configured-funds', { year, search }],
        queryFn: async () => {
            const raw = await getListConfiguredFunds(year, search);

            return formatListFundAgendaAdapter(raw.data);
        },
        initialData: [],
        enabled: !!year 
    });

    return {
        fundList,
        isFetchingFundList
    };
}
