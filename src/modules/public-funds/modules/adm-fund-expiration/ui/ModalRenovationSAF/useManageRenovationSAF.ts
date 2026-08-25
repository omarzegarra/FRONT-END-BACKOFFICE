import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetAvailableFundsRenov } from "../../hooks/useGetAvailableFundsRenov";
import { useFundExpirationContext } from "../../provider/FundExpirationProvider";

export const useManageRenovationSAF = (fundDecisionConfigId: number) => {

    const { listAvailableFunds, isFetchingListAvailableFunds, totalElements, totalPages, 
        urlPagParamsAvaiFund, setUrlPagParamsAvaiFund } = useGetAvailableFundsRenov(fundDecisionConfigId)
    
    const { modalFormAvailableFund } = useFundExpirationContext();
        
    const { parentRef, virtualizer } = useVirtualizedRows({
        items: listAvailableFunds,
        estimateSize: 200,
    });

    return {
        parentRef,
        virtualizer,
        isFetchingListAvailableFunds,
        listAvailableFunds,
        setUrlPagParamsAvaiFund,
        totalElements,
        totalPages,
        urlPagParamsAvaiFund,
        modalFormAvailableFund
    };
}