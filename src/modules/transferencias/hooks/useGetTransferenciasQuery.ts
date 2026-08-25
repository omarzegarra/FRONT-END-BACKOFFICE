import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { IBodyListaTransRequest } from "../interfaces/request/lista-transferencia.interface";
import { getListaTransferencias } from "../services/transferencias.service";

interface IBodyListaTransWrapper {
    page: number;
    size: number;
    bodyRequest: IBodyListaTransRequest;
}

export const useGetTransferenciasQuery = ({ bodyRequest, page, size }: IBodyListaTransWrapper) => {
    const [totalPages, setTotalPages] = useState(0);
    const [totalElement, setTotalElement] = useState(0);

    const {
        data: dataTableTransferencias = [],
        isFetching: isFetchingTransferencias,
        ...transferenciaRest
    } = useQuery({
        queryKey: ["get-lista-transferencia", { page, size, bodyRequest }],
        queryFn: async () => {
            const response = await getListaTransferencias(bodyRequest, page, size);
            setTotalPages(response.data.totalPaginas);
            setTotalElement(response.data.totalElementos);
            return response.data.resultados;
        },
    });

    return {
        dataTableTransferencias,
        isFetchingTransferencias,
        totalElement,
        totalPages,
        ...transferenciaRest
    };
};
