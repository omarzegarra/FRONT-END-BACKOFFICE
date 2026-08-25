import { useState } from "react";
import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetClientFundExpiration } from "../../../hooks/useGetClientFundExpiration";
import { useModal } from "@global/hooks/useModal";
import { useUpdateExpirationManageState } from "../../../hooks/useUpdateExpirationManageState";
import { IClientFundExpirationResponse } from "../../../interfaces/client-fundexp.interface";
import { STATES_MANAGE_FUNDEXPIRATION } from "../../../const";

export const useClientFundExpirationTable = () => {

    const { listClientFundExpiration, isFetchingListClientFundExp, totalElements, totalPages,
        mainViewPaginationParams, setMainViewPaginationParams} = useGetClientFundExpiration();

    const { updateExpirationManageStateAsync } = useUpdateExpirationManageState();

    const [clientToPreConfirm, setClientToPreConfirm] = useState<IClientFundExpirationResponse | null>(null);
    const [contractDecisionIdToView, setContractDecisionIdToView] = useState<number | null>(null);
    const [clientDecisionToView, setClientDecisionToView] = useState<IClientFundExpirationResponse | null>(null);

    const modalMethods = useModal()
    const modalContractDetailMethods = useModal()

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: listClientFundExpiration,
        estimateSize: 200,
    });

    const handleOpenPreConfirm = (clientFundExpConfig: IClientFundExpirationResponse) => {
        setClientToPreConfirm(clientFundExpConfig);
        modalMethods.openModal();
    }

    const handleOpenContractDetail = (clientFundExpConfig: IClientFundExpirationResponse) => {
        setContractDecisionIdToView(clientFundExpConfig.clientManageId);
        setClientDecisionToView(clientFundExpConfig);
        modalContractDetailMethods.openModal();
    }

    const handleOnConfirm = async () => {
        if (!clientToPreConfirm) return;

        await updateExpirationManageStateAsync({
            manageId: clientToPreConfirm.clientManageId,
            statusCode: Number(STATES_MANAGE_FUNDEXPIRATION.TO_BE_CONFIRMED.ID),
            observation: ""
        });

        setClientToPreConfirm(null);
        modalMethods.closeModal();
    }

    return {
        parentRef,
        virtualizer,
        isFetchingListClientFundExp,
        listClientFundExpiration,
        setMainViewPaginationParams,
        totalElements,
        totalPages,
        mainViewPaginationParams,
        modalMethods,
        handleOpenPreConfirm,
        handleOnConfirm,
        modalContractDetailMethods,
        contractDecisionIdToView,
        clientDecisionToView,
        handleOpenContractDetail
    };
}