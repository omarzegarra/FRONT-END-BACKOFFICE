import { useQuery } from "@tanstack/react-query";
import { getAllAccountTypes } from "../services/fund-expiration.service";
import { formatToSelectAccountTypes } from "../adapter/fund-expiration.adapter";

export const useGetAllAccountTypes = () => {

    const { data: listAccountTypes, isFetching: isFetchingAccountTypes } = useQuery({
        queryKey: ['getAllAccountTypes'],
        queryFn: async () => {
            const raw = await getAllAccountTypes();
            return formatToSelectAccountTypes(raw.data);
        },
        enabled: true,
        initialData: []
    });

    return {
        listAccountTypes,
        isFetchingAccountTypes
    };
}
