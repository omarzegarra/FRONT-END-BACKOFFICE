import { useQuery } from "@tanstack/react-query";
import { formatSignatoryData } from "../adapter/clientes.adapter";
import { getSignatoryData } from "../service/clients.service";

export const useGetSignatoryData = (id: String) => {
    const { data: signatoryData, isFetching: isFetchingSignatoryData } = useQuery({
        queryKey: ['saf-get-signatory-data'],
        queryFn: async () => {
            const raw = await getSignatoryData(id);
            return formatSignatoryData(raw.data);
        },
        enabled: !!id,
        initialData: {
            clientCode: '',
            officialCode: '',
            cpGenerationEnabled: '',
            subjectCpType: '',
            subjectCpName: '',
            subjectCpLastName: '',
            subjectCpDoc: '',
            subjectCpPhone: '',
            subjectCpEmail: '',
            signatureTypeCp: '',
            funcGenId: ''
        },
    });

    return {
        signatoryData,
        isFetchingSignatoryData
    };
};
