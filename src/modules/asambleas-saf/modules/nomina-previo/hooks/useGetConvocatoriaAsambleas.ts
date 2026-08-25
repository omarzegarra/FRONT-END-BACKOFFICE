import { useQuery } from "@tanstack/react-query";
import { getConvocatoriasByYear } from "../service/asistencia-preview.service";
import { formatListConvAsamblea } from "../adapter/asistencia-preview.adapter";

export const useGetConvocatoriaAsambleas = (anio: number) => {
    
    const { data: listConvocatoriaAsamblea, isFetching: isFetchingListConvAsamblea } = useQuery({
        queryKey: ['getConvocatoriaAsamblea', {anio}],
        queryFn: async () => {  
            const raw = await getConvocatoriasByYear(anio);
            return formatListConvAsamblea(raw.data);
        },
        enabled: !!anio,
        initialData: []
    });

    return {
        listConvocatoriaAsamblea,
        isFetchingListConvAsamblea
    };
}