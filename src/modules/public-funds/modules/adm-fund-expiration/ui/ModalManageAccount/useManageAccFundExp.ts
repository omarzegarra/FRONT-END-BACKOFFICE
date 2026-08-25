import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetFundExpAccounts } from "../../hooks/useGetFundExpAccounts";

export const useManageAccFundExp = () => {

    const { listFundExpAccounts, isFetchingListFundExpAccounts, totalElements, totalPages, urlPagParamsAccounts, setUrlPagParamsAccounts } = useGetFundExpAccounts()
    
    const { parentRef, virtualizer } = useVirtualizedRows({
        items: listFundExpAccounts,
        estimateSize: 200,
    });

    return {
        parentRef,
        virtualizer,
        isFetchingListFundExpAccounts,
        listFundExpAccounts,
        setUrlPagParamsAccounts,
        totalElements,
        totalPages,
        urlPagParamsAccounts
    };
}