import { useQuery } from "@tanstack/react-query";
import { useFilterParamsClient } from "../store/useFilterParamsClient";
import { getListClientesCartaPoder } from "../service/clients.service";
import { formatListClientesCartaPoder } from "../adapter/clientes.adapter";
import { useState } from "react";


export const useGetListClientes = () => {
    const [totalElements, setTotalElements] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const bodyRequest = useFilterParamsClient((state) => state.bodyRequest);
    const urlParams = useFilterParamsClient((state) => state.urlParams);
    const setUrlParams = useFilterParamsClient((state) => state.setUrlParams);
    
    const { data: dataTable, isFetching: isFetchingDataTable } = useQuery({
        queryKey: ['getClientesCartaPoderList', {bodyRequest, urlParams}],
        queryFn: async () => {
            const raw = await getListClientesCartaPoder(bodyRequest, urlParams);
            setTotalElements(raw.data.totalElements);
            setTotalPages(raw.data.totalPages);
            return formatListClientesCartaPoder(raw.data.content);
        },
        enabled: !!bodyRequest.codFunc && !!bodyRequest.fechaCierre,
        initialData: [],
    });

    return {
        totalElements,
        totalPages,
        urlParams,
        setUrlParams,
        dataTable,
        isFetchingDataTable
    };
}
