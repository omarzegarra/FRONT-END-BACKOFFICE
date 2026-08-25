import { useQuery } from "@tanstack/react-query";
import { getDocumentTypes } from "../services/client-fundexp.service";
import { formatToSelectAccountTypes } from "modules/public-funds/modules/adm-fund-expiration/adapter/fund-expiration.adapter";

export const useGetDocumentTypes = () => {

    const { data: listDocumentTypes, isFetching: isFetchingDocumentTypes } = useQuery({
        queryKey: ['getDocumentTypes'],
        queryFn: async () => {
            const raw = await getDocumentTypes();
            return formatToSelectAccountTypes(raw.data);
        },
        enabled: true,
        initialData: []
    });

    return {
        listDocumentTypes,
        isFetchingDocumentTypes
    };
}
