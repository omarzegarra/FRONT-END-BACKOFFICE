import { useQuery } from "@tanstack/react-query";
import { getAsistentesByConvocatoria } from "../service/asistentes.service";
import { formatAsistantListOptionAdapter } from "../adapter/asistentes.adapter";

export const useGetAsistantListOption = (convocatoriaId: string) => {
    const { data: asistantList, isFetching: isFetchingAsistantList } = useQuery({
        queryKey: ['saf-list-asistant', { convocatoriaId }],
        queryFn: async () => {
            const raw = await getAsistentesByConvocatoria(convocatoriaId);

            return formatAsistantListOptionAdapter(raw.data);
        },
        enabled: !!convocatoriaId,
        initialData: [],
    });

    return {
        asistantList,
        isFetchingAsistantList
    };
};