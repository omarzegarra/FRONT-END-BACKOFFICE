import { useQuery } from "@tanstack/react-query";
import { getDiasFeriados } from "../service/asambleas-saf.service";

export const useGetDiasFeriados = () => {
    
    const { data: listDiasFeriados, isFetching: fetchingDiasFeriados } = useQuery({
        queryKey: ['getDiasHabilesAsam'],
        queryFn: async () => {
            const raw = await getDiasFeriados();
            
            return raw.data;
        },
        enabled: true,
        initialData: []
    });

    return {
        listDiasFeriados,
        fetchingDiasFeriados
    };
}