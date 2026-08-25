import { useQuery } from "@tanstack/react-query";
import { formatListFuncGenerales } from "../adapter/clientes.adapter";
import { getFuncionariosGenerales } from "../service/clients.service";

export const useGetFuncionariosGenerales = () => {
    const { data: funcGeneralList, isFetching: isFetchingFuncGeneralList } = useQuery({
        queryKey: ['saf-list-func-general'],
        queryFn: async () => {
            const raw = await getFuncionariosGenerales();

            return formatListFuncGenerales(raw.data);
        },
        initialData: []
    });

    return {
        funcGeneralList,
        isFetchingFuncGeneralList
    };
};
