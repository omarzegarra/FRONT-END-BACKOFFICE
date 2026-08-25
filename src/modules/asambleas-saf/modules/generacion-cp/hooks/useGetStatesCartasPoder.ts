import { useState } from "react";
import { useGeneradorCPContext } from "../provider/GenCartaPoderProvider";
import { useQuery } from "@tanstack/react-query";
import { getClienteCartaPoder, getStatesCP } from "../service/generador-cp.service";
import { formatCatalogElement } from "../../clientes/adapter/clientes.adapter";

export const useGetStatesCartasPoder = () => {
    
    const { data: listStatesCartasPoder, isFetching: isFetchingListStatesCP } = useQuery({
        queryKey: ['getStatesCartaPoder'],
        queryFn: async () => {
            const raw = await getStatesCP();
            
            return formatCatalogElement(raw.data);
        },
        initialData: []
    });

    return {
        listStatesCartasPoder,
        isFetchingListStatesCP
    };
}