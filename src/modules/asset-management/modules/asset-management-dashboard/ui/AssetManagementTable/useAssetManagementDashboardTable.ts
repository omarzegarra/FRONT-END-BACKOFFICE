import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { queryClient } from "@global/providers";
import { useQuery } from "@tanstack/react-query";
import { useAssetDashboardParams } from "../../store/useAssetDashboardParams.store";
import { getDashboardDocuments } from "../../services/dashboard.service";
import { IAssetDocument } from "../../interfaces/dashboard.interface";
import { useRef } from "react";

export const useAssetManagementDashboardTable = () => {

    const setUrlParams = useAssetDashboardParams((s) => s.setUrlParams);
    const urlParams = useAssetDashboardParams((s) => s.urlParams);
    const bodyRequest = useAssetDashboardParams((s) => s.bodyRequest);

    const { data, isFetching: isFetchingDataTable, isLoading: isLoadingDataTable } = useQuery({
        queryKey: ["get-dashboard-documents", { urlParams, bodyRequest }],
        queryFn: async () => {
            const res = await getDashboardDocuments({
                codempList: bodyRequest.patrimonio?.length > 0 ? bodyRequest.patrimonio : null,
                tipoDocumento: bodyRequest.tipoDocumento || null,
                assetTypeId: bodyRequest.tipoActivo ? Number(bodyRequest.tipoActivo) : null,
                estado: bodyRequest.estado || null,
                buscarActivo: bodyRequest.assetSearch || null,
                pageSize: urlParams.size,
                pageNumber: urlParams.page,
            });
            return res.data;
        },
        enabled: bodyRequest?.patrimonio?.length > 0
    });

    const dataTable: IAssetDocument[] = data?.items ?? [];
    const totalElements = data?.pagination.totalItems ?? 0;
    const totalPages = data?.pagination.totalPages ?? 0;
    const size = urlParams.size;
    const page = urlParams.page;

    const refresh = () => {
        queryClient.invalidateQueries({
            queryKey: ["get-dashboard-documents"],
        });
    };

    // const { parentRef, virtualizer } = useVirtualizedRows({
    //     items: dataTable,
    //     estimateSize: 200,
    // });
    const parentRef = useRef(null);
    const virtualizer = { getVirtualItems: () => [], measureElement: undefined };

    return {
        isFetchingDataTable,
        parentRef,
        virtualizer,
        dataTable,
        totalElements,
        setUrlParams,
        size,
        totalPages,
        page,
        refresh,
        isLoadingDataTable
    };
};