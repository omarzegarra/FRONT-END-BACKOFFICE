import { useQuery } from "@tanstack/react-query";
import { listPuntosAgenda } from "../service/puntos-agenda.service";
import { useFilterParamsPuntosAgenda } from "../store/useFilterParamsPuntosAgenda";
import { formatListPuntosAgenda } from "../adapter/puntos-agenda";
import { useEffect } from "react";
import { useSearchParams } from "next/navigation";


export const useGetListPuntosAgenda = () => {
    const bodyRequest = useFilterParamsPuntosAgenda((state) => state.bodyRequest);
    const setBodyRequest = useFilterParamsPuntosAgenda((state) => state.setBodyRequest);
  	const searchParams = useSearchParams();

    useEffect(() => {
        const parsedFilters = {
            anio: searchParams.get("year") || String(new Date().getFullYear()),
            codFondo: searchParams.get("fundCode") || "0",
        };
        setBodyRequest(parsedFilters);
    }, [setBodyRequest]);

    const { data: dataTable, isFetching: isFetchingDataTable } = useQuery({
        queryKey: ['getListPuntosAgenda', {bodyRequest}],
        queryFn: async () => {
            const {anio, codFondo} = bodyRequest;
            const raw = await listPuntosAgenda(anio, codFondo);
            return formatListPuntosAgenda(raw.data);
        },
        enabled: !!bodyRequest.anio,
        initialData: [],
    });

    return {
        dataTable,
        isFetchingDataTable
    };
}
