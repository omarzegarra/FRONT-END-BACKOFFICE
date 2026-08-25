import { useQuery } from "@tanstack/react-query";
import { getListFundAssemblyAgenda } from "../service/puntos-agenda.service";
import { formatListFundAgendaAdapter } from "../adapter/puntos-agenda";

export const useGetListFundAgendaPoints = (year: string, search: string) => {
    const { data: fundList, isFetching: isFetchingFundList } = useQuery({
        queryKey: ['saf-list-fund-agenda', { year, search }],
        queryFn: async () => {
            const raw = await getListFundAssemblyAgenda(year, search);

            return formatListFundAgendaAdapter(raw.data);
        },
        enabled: !!year,
        initialData: [],
    });

    return {
        fundList,
        isFetchingFundList
    };
};
