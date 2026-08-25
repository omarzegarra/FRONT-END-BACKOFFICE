import { useQuery } from "@tanstack/react-query";
import { getRegistrantesByConvocatoria } from "../../asistentes/service/asistentes.service";
import { useMonitorEventContext } from "../provider/MonitorEventProvider";
import { getRegistrantIN } from "../service/monitor-event.service";
import { customRound } from "../../asistentes/adapter/asistentes.adapter";

export const useCalculateCurrentQuorum = (convocatoriaId: string, fCorte: string, codFon: string) => {
    const { setCurrentQuorum } = useMonitorEventContext();

    const { data: listAttendanceIN, isFetching: isFetchingListAttendanceIN } = useQuery({
        queryKey: ['getCurrentQuorum', convocatoriaId],
        queryFn: async () => {
            const raw = await getRegistrantIN(convocatoriaId, fCorte, codFon);

            const totalParticipation = raw.data.reduce(
                (acc, item) => acc + Number(item.participation),
                0
            );

            setCurrentQuorum(totalParticipation);

            return raw.data;
        },
        enabled: !!convocatoriaId,
        initialData: []
    });

    return {
        listAttendanceIN,
        isFetchingListAttendanceIN
    };
}