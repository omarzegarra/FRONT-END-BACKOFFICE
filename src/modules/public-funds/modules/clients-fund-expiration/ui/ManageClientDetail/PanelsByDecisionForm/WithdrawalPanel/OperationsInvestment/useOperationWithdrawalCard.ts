import { UseFormSetValue } from "react-hook-form"
import { useClientFundExpContext } from "../../../../../provider/ClientFundExpProvider"
import { WithdrwalFormSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { useEffect } from "react"
import { IDetailComponentRules } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { formatDecimalNumber } from "modules/public-funds/utils/formatUtils"

export const useOperationWithdrawalCard = (
    setValue: UseFormSetValue<WithdrwalFormSchema>,
    index: number,
    componentConfig: IDetailComponentRules
) => {

    /* ********************************* Variables Globales ********************************* */
    const { selectedClientFundExp } = useClientFundExpContext()

    useEffect(() => {
        if (!!selectedClientFundExp) setValue(`operations.${index}.amount`, formatDecimalNumber(String(selectedClientFundExp[componentConfig.amountType]), 2))
    }, [selectedClientFundExp])
   
    return {
        selectedClientFundExp
    }
}
