import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useModal } from "@global/hooks/useModal";
import { useState } from "react";
import { IFundExpConfigDto, IFundExpConfigResponse, IFundExpInfoViewResponse } from "../../interfaces/fund-expiration.interface";
import { mapperToFundExpConfigDto } from "../../adapter/fund-expiration.adapter";
import { useGetExpirationConfigByFund } from "../../hooks/useGetExpirationConfigByFund";
import { useFundExpirationContext } from "../../provider/FundExpirationProvider";

export const useFundExpConfigTable = (fundExpInfo: IFundExpInfoViewResponse) => {

    const { listFundExpirationConfig, isFetchingListFundExpConfig, totalElements, totalPages,
        urlPagParamsFundExpConfig, setUrlPagParamsFundExpConfig } = useGetExpirationConfigByFund(Number(fundExpInfo.fundCode));

    const { setFundProcessId, fundProcessId, modalManageDecision } = useFundExpirationContext();

    const modalManageMethod = useModal();
    const modalManageOption = useModal();

    const [fundExpConfigDto, setFundExpConfigDto] = useState<IFundExpConfigDto>()

    const handleOpenManageMethod = (itemRow: IFundExpConfigResponse) => {
        setFundExpConfigDto(mapperToFundExpConfigDto(itemRow, fundExpInfo))
        modalManageMethod.openModal()
    }

    const handleOpenManageDecision = (itemRow: IFundExpConfigResponse) => {
        setFundExpConfigDto(mapperToFundExpConfigDto(itemRow, fundExpInfo))
        modalManageDecision.openModal()
    }

    const handleOpenManageOption = (itemRow: IFundExpConfigResponse) => {
        setFundExpConfigDto(mapperToFundExpConfigDto(itemRow, fundExpInfo))
        modalManageOption.openModal()
    }

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: listFundExpirationConfig,
        estimateSize: 200,
    });

    return {
        parentRef,
        virtualizer,
        isFetchingListFundExpConfig,
        listFundExpirationConfig,
        setUrlPagParamsFundExpConfig,
        totalElements,
        totalPages,
        urlPagParamsFundExpConfig,
        fundExpConfigDto,
        modalManageDecision: {
            ...modalManageDecision,
            openModalCustom: handleOpenManageDecision
        }, 
        modalManageMethod: {
            ...modalManageMethod,
            openModalCustom: handleOpenManageMethod
        }, 
        modalManageOption: {
            ...modalManageOption,
            openModalCustom: handleOpenManageOption 
        },
        setFundProcessId, fundProcessId
    };
}