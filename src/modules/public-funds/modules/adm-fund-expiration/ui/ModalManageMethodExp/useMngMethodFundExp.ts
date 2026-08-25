import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetMethodsByFundExp } from "../../hooks/useGetMethodsByFundExp";
import { useGetColocAgents } from "modules/public-funds/modules/administrator/hooks/useGetColocAgents";

export const useMngMethodFundExp = (fundProcessId: number) => {

    const { listMethodsFundExp, 
        isFetchingListMethodsFundExp, 
        totalElements, 
        totalPages, 
        urlPagParamsMethods, 
        setUrlPagParamsMethods } = useGetMethodsByFundExp(fundProcessId)
    
    const {colocAgents, isFetchingColocAgents}  = useGetColocAgents();

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: listMethodsFundExp,
        estimateSize: 200,
    });

    return {
        parentRef,
        virtualizer,
        isFetchingListMethodsFundExp,
        listMethodsFundExp,
        setUrlPagParamsMethods,
        totalElements,
        totalPages,
        urlPagParamsMethods,
        colocAgents,
        isFetchingColocAgents
    };
}