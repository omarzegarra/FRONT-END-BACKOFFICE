import { useQuery } from "@tanstack/react-query";
import { getFechasBloqueadas } from "modules/conciliations-saf/configuration/services/concilconfig.service";

export const useGetFechasBloqueadas = () => {

    const { data: fechasBloqueadas, isFetching: isFetchingFechasBloqueadas } = useQuery({
        queryKey: ['getFechasBloqueadasSimulador'],
        queryFn: async () => {
            const { data } = await getFechasBloqueadas();
            return data;
        },
        enabled: true
    });

    return {
        fechasBloqueadas,
        isFetchingFechasBloqueadas
    };
};