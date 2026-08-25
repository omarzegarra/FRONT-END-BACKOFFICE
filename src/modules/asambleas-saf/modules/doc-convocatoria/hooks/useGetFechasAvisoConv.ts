import { useQuery } from "@tanstack/react-query";
import { getFechasAvisoConv } from "../service/convocatoria.service";

export const useGetFechasAvisoConv = (anio: string) => {
    
    const { data: listFechasAviso, isFetching: isFetchingListFechasAviso } = useQuery({
        queryKey: ['getFechasAviso', anio],
        queryFn: async () => {
            const raw = await getFechasAvisoConv(anio);
            
            return raw.data;
        },
        enabled: true,
        initialData: []
    });

    return {
        listFechasAviso,
        isFetchingListFechasAviso
    };
}