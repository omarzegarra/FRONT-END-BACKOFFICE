import { useQuery } from "@tanstack/react-query";
import { formatPuntoAgendaData } from "../adapter/puntos-agenda";
import { getPuntoAgendaData } from "../service/puntos-agenda.service";


export const useGetPuntoAgendaData = (id: string) => {
    const { data: puntoAgenda, isFetching: isFetchingPuntoAgenda } = useQuery({
        queryKey: ['saf-get-punto-agenda-data', { id }],
        queryFn: async () => {
            const raw = await getPuntoAgendaData(id);

            return formatPuntoAgendaData(raw.data);
        },
        enabled: !!id
    });

    return {
        puntoAgenda,
        isFetchingPuntoAgenda
    };
}
