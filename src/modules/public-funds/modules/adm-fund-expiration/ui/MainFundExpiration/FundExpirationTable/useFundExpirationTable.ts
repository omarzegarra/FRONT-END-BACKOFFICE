import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetFundExpirationConfig } from "../../../hooks/useGetFundExpirationConfig";
import { IFundExpInfoViewResponse } from "../../../interfaces/fund-expiration.interface";
import { useFundExpirationContext } from "../../../provider/FundExpirationProvider";
import { mapperToFundExpMainConfigDto } from "../../../adapter/fund-expiration.adapter";

export const useFundExpirationTable = () => {

    const { listFundExpirationConfig, isFetchingListFundExpConfig, totalElements, totalPages, 
        urlSearchPagParams, setUrlSearchPagParams } = useGetFundExpirationConfig();

    const { modalFormFundExpMain, setFundExpMainConfigRow, fundExpMainConfigRow } = useFundExpirationContext()

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: listFundExpirationConfig,
        estimateSize: 200,
    });

    const handleOpenFormFundExpMain = (itemRow: IFundExpInfoViewResponse) => {
        setFundExpMainConfigRow(mapperToFundExpMainConfigDto(itemRow))
        modalFormFundExpMain.openModal()
    }

    return {
        parentRef,
        virtualizer,
        isFetchingListFundExpConfig,
        listFundExpirationConfig,
        setUrlSearchPagParams,
        totalElements,
        totalPages,
        urlSearchPagParams,
        modalFormFundExpMain: {
            ...modalFormFundExpMain,
            openModalCustom: handleOpenFormFundExpMain
        },
        fundExpMainConfigRow
    };
}