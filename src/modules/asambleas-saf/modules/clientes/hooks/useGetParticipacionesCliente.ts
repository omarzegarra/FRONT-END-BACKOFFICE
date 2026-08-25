import { useQuery } from "@tanstack/react-query";
import { formatParticipacionesClienteData } from "../adapter/clientes.adapter";
import { getParticipacionesCliente } from "../service/clients.service";

export const useGetListParticipacionesCliente = (id: String, fechaCierre: String) => {
    const { data: listParticipacionesCliente, isFetching: isFetchingListParticipacionesCliente } = useQuery({
        queryKey: ['saf-get-participaciones-cliente'],
        queryFn: async () => {
            const fechaCierreFormatted = fechaCierre.substring(0,2) + "-" + fechaCierre.substring(2,4) + "-" + fechaCierre.substring(4,8);
            const raw = await getParticipacionesCliente(id, fechaCierreFormatted);
            return raw.data.map(item => formatParticipacionesClienteData(item));
        },
        enabled: !!id,
        initialData: [],
    });

    return {
        listParticipacionesCliente,
        isFetchingListParticipacionesCliente
    };
};
