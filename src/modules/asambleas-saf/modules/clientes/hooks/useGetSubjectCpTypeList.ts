import { useQuery } from "@tanstack/react-query";
import { formatCatalogElement } from "../adapter/clientes.adapter";
import { getSubjectCpType } from "../service/clients.service";
import { TIPO_GENERACION_CP } from "modules/asambleas-saf/const/enums";

export const useGetSubjectCpTypeList = () => {
    const { data: subjectCpTypeList, isFetching: isFetchingSubjectCpTypeList } = useQuery({
        queryKey: ['saf-get-subject-cp-type-list'],
        queryFn: async () => {
            const raw = await getSubjectCpType();
            return formatCatalogElement(raw.data);
        },
        initialData: [],
    });

    return {
        subjectCpTypeList,
        isFetchingSubjectCpTypeList
    };
};
