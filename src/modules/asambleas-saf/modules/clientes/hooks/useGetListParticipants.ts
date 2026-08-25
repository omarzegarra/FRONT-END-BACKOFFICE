import { useQuery } from "@tanstack/react-query";
import { formatListFundAgendaAdapter } from "../adapter/clientes.adapter";
import { getListParticipants } from "modules/asambleas-saf/service/asambleas-saf.service";

export const useGetListParticipants = (codFunc: string, search: string) => {
    const { data: participantList, isFetching: isFetchingParticipantList } = useQuery({
        queryKey: ['saf-list-fund-agenda', { codFunc, search }],
        queryFn: async () => {
            const raw = await getListParticipants(codFunc, search);

            return formatListFundAgendaAdapter(raw.data);
        },
        enabled: !!codFunc,
        initialData: [],
    });

    return {
        participantList,
        isFetchingParticipantList
    };
};
