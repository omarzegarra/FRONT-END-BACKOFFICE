import { useLoaderStore } from "@global/store/loader/useLoader";
import { useState } from "react";
import { useConsolidatedAccountParams } from "../store/useConsolidatedAccountParams";
import { useQuery } from "@tanstack/react-query";
import { getPatrimonyClosure } from "../../accounting-close/services/accounting-close.service";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useRowSelect } from "@global/providers/RowSelectProvider";

export const useConsolidatedAccountTable = () => {

    const { resetSelectRow } = useRowSelect();
    const [ totalElements, setTotalElements ] = useState(0);
    const [ totalPages, setTotalPages ] = useState(0);
    const setLoader = useLoaderStore((state) => state.setLoader);

    const setUrlParams = useConsolidatedAccountParams((state) => state.setUrlParams);
    const urlParams = useConsolidatedAccountParams((state) => state.urlParams);
    const bodyRequest = useConsolidatedAccountParams((state) => state.bodyRequest);

    const { page = 0, size = 100 } = urlParams;

    const anio = bodyRequest?.dateInit? new Date(bodyRequest.dateInit).getFullYear() + 1: undefined;

    const {
        data: dataTable = [],
        isFetching: isFetchingDataTable
    } = useQuery({
    queryKey: ["get-cuentas-cerrar", anio, page, size],
    queryFn: async () => {
        const res = await getPatrimonyClosure(anio, page, size);
        setTotalElements(res.data.pagination.totalItems);
        setTotalPages(res.data.pagination.totalPages);
        setLoader(false);
        return res.data.items;
    },
        enabled: typeof anio === "number"
    });

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: dataTable,
        estimateSize: 200
    });

    return {
        parentRef,
        virtualizer,
        dataTable,
        isFetchingDataTable,
        setUrlParams,
        totalElements,
        totalPages,
        page,
        size,
        resetSelectRow
    }

}