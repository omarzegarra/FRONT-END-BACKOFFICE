import { useQuery } from "@tanstack/react-query";
import { getAsambleasFondoDates } from "../service/main-calendar.service";
import { formatAsambleaFondoDates } from "../adapter/main-calendar";

export const useGetAsambleaFondoDates = (year: number, month: number) => {
    const { data: fundDates } = useQuery({
        queryKey: ['saf-asambleas-list-dates', {year, month}],
        queryFn: async () => {
            const raw = await getAsambleasFondoDates(year, month);
            return raw.data.map(formatAsambleaFondoDates);
        },
        initialData: [],
    });

    return {
        fundDates
    };
}
