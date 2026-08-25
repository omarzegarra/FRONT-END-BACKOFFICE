import { useQuery } from "@tanstack/react-query";
import { formatListOfficials } from "../adapter/clientes.adapter";
import { getListOfficials } from "modules/asambleas-saf/service/asambleas-saf.service";

export const useGetListOfficials = (usu: string) => {
    const { data: officialList, isFetching: isFetchingOfficialList } = useQuery({
        queryKey: ['saf-list-asambly-officials', { usu }],
        queryFn: async () => {
            const raw = await getListOfficials(usu);

            return formatListOfficials(raw.data);
        },
        enabled: !!usu,
        initialData: [],
    });

    return {
        officialList,
        isFetchingOfficialList
    };
};
