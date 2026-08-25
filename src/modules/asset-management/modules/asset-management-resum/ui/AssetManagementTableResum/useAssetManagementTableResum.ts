import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { getPatrimoniesResumListAssetManagement } from "modules/asset-management/modules/asset-management/services/asset-management.service";
import { useQueryParamsAssetStore } from "modules/asset-management/modules/asset-management/store/useQueryParamsAssetStore";
import { useState } from "react"

export const useAssetManagementTableResum = () => {

    const [ totalElements , setTotalElements ] = useState(0);
    const [ totalPages, setTotalPages ] = useState(0);
    const setUrlParams = useQueryParamsAssetStore((state) => state.setUrlParams);
    const urlParams = useQueryParamsAssetStore((state) => state.urlParams);
    const bodyRequest = useQueryParamsAssetStore((state) => state.bodyRequest);
    const queryClient = useQueryClient();

    const { data: dataTable = [], isFetching: isFetchingDataTable } = useQuery({
        queryKey: [ "get-patrimonios-resumen-list-asset-management", { urlParams, bodyRequest }],
        queryFn: async () => {
            const raw = await getPatrimoniesResumListAssetManagement({
                page: urlParams.page,
                size: urlParams.size,
                search: +bodyRequest.company
            });
            setTotalElements(raw.data.pagination.totalItems);
            setTotalPages(raw.data.pagination.totalPages);
            return raw.data.items;
            
        },
    });

    const refresh = () => {
        queryClient.invalidateQueries({
            queryKey: [ "get-patrimonios-resumen-list-asset-management" ],
        });
    };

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
        refresh,
        ...urlParams,
    };
};