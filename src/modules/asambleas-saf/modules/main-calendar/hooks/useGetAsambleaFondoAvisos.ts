import { useQuery } from "@tanstack/react-query";
import { getAsambleasFondoDatesAvisos } from "../service/main-calendar.service";
import { formatAsambleaFondoDatesAvisos, groupAsambleaFondoByFechaAviso } from "../adapter/main-calendar";

export const useGetAsambleaFondoAvisos = (year: number, month: number) => {
    const { data: asambleaAvisoDates } = useQuery({
        queryKey: ['saf-asambleas-list-avisos', {year, month}],
        queryFn: async () => {
            const raw = await getAsambleasFondoDatesAvisos(year, month);
            const data = raw.data.map(formatAsambleaFondoDatesAvisos);
            return groupAsambleaFondoByFechaAviso(data);
        },
        initialData: {},
    });

    return {
        asambleaAvisoDates
    };
}
