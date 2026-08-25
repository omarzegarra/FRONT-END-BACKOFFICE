import { useLoaderStore } from "@global/store/loader/useLoader";
import { useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { useContratosComisionesParams } from "../../store/useContratosComisionesParams";
import { useContratosComisionesQuery } from "../../store/useContratosComisionesQuery";
import { IContratosComisionesItem } from "../../interface/contratos-comisiones.interface";

export const useContratosComisionesTabla = () => {

    const [ limite, setLimite ] = useState(50);

    const setUrlParams = useContratosComisionesParams((s) => s.setUrlParams);
    const urlParams = useContratosComisionesParams((s) => s.urlParams);
    const bodyRequest = useContratosComisionesParams((s) => s.bodyRequest);

    const setLoader = useLoaderStore((state) => state.setLoader);

    const queryClient = useQueryClient();
    const refreshTable = () => {
        queryClient.invalidateQueries({
            queryKey: [ "get-contratos-comisiones" ]
        });
    };

    const { page, size } = useContratosComisionesParams((s) => s.urlParams);

    const { data, isFetching } = useContratosComisionesQuery({
        page,
        size,
        ...bodyRequest
    });

    const items: IContratosComisionesItem[] = (data as any) ?? [];

    return {
      dataTable: items,
      isFetchingDataTable: isFetching,
      limite,
      total: items.length,
      totalElements: items.length,
      setUrlParams,
      size,
      totalPages: 0,
      page
  };

};