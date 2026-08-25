import { useVirtualizedRows } from "@global/hooks/useVirtualizedRows";
import { useGetPaymentOptions } from "../../hooks/useGetPaymentOptions";
import { useState } from "react";
import { IOptionsPaymentResponse } from "../../interfaces/fund-expiration.interface";
import { useModal } from "@global/hooks/useModal";
import { useFundExpirationContext } from "../../provider/FundExpirationProvider";

export const useManageOptionPayments = (fundProcessId: number) => {
    
    const { listPaymentOptions, isFetchingListPaymentOptions }  = useGetPaymentOptions(fundProcessId);
    const [ optionPayRow , setOptionPayRow] = useState<IOptionsPaymentResponse>()
    const { modalFormOptionPay } = useFundExpirationContext()

    const { parentRef, virtualizer } = useVirtualizedRows({
        items: listPaymentOptions,
        estimateSize: 200,
    });

    const handleOpenFormOption = (selectedRow: IOptionsPaymentResponse) => {
        setOptionPayRow(selectedRow)
        modalFormOptionPay.openModal()
    }

    return {
        parentRef,
        virtualizer,
        isFetchingListPaymentOptions,
        listPaymentOptions,
        optionPayRow,
        modalFormOptionPay,
        handleOpenFormOption
    };
}