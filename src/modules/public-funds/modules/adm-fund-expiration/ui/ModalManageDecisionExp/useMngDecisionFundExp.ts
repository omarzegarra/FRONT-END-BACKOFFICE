import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetDecisionsByFundExp } from "../../hooks/useGetDecisionsByFundExp";
import { useModal } from "@global/hooks/useModal";
import { useRouter } from "next/navigation";

export const useMngDecisionFundExp = (fundProcessId: number) => {

    const { listDecisionFundExp,
        isFetchingListDecisionFundExp,
        totalElements,
        totalPages,
        urlPagParamsDecisions,
        setUrlPagParamsDecisions } = useGetDecisionsByFundExp(fundProcessId)

    const router = useRouter();
    const additionalConfigModal = useModal();

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: listDecisionFundExp,
        estimateSize: 200,
    });

    const handleOpenDecisionConfig = (fundDecisionConfigId: number, catalogDecisionId: number) => {
        router.push(
            `?catalogDecisionId=${catalogDecisionId}&fundDecisionId=${fundDecisionConfigId}`
        );
    };

    return {
        parentRef,
        virtualizer,
        isFetchingListDecisionFundExp,
        listDecisionFundExp,
        setUrlPagParamsDecisions,
        totalElements,
        totalPages,
        urlPagParamsDecisions,
        handleOpenDecisionConfig,
        additionalConfigModal
    };
}