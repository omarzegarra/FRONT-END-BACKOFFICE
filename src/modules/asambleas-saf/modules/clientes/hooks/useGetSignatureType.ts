import { useQuery } from "@tanstack/react-query";
import { formatCatalogElement } from "../adapter/clientes.adapter";
import { getSignatureType } from "../service/clients.service";

export const useGetSignatureType = () => {
    const { data: signatureTypes, isFetching: isFetchingSignatureTypes } = useQuery({
        queryKey: ['saf-get-signature-type'],
        queryFn: async () => {
            const raw = await getSignatureType();
            return formatCatalogElement(raw.data);
        },
        initialData: [],
    });

    return {
        signatureTypes,
        isFetchingSignatureTypes
    };
};
