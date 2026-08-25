import { useEffect, useState } from "react"
import { Control, useWatch } from "react-hook-form"
import { useClientFundExpContext } from "../../../../../provider/ClientFundExpProvider"
import { Renovation3420FormSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { IDetailComponentRules} from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { FORM_IDS, INITIAL_VALIDATION_AMOUNTS } from "modules/public-funds/modules/clients-fund-expiration/const"
import { useDecisionManagementStore } from "modules/public-funds/modules/clients-fund-expiration/store/useDecisionManagementStore"
import { useGetFundDecisionAccount } from "modules/public-funds/modules/adm-fund-expiration/hooks/useGetFundDecisionAccount"
import { useRenovation3420Store } from "modules/public-funds/modules/clients-fund-expiration/store/useRenovation3420Store"
import { formatNumberSigns, unFormattedStringToNumber } from "modules/public-funds/utils/formatUtils"
import { useGetAllAccountTypes } from "modules/public-funds/modules/adm-fund-expiration/hooks/useGetAllAccountTypes"

export const useOperationRenov3420Card = (
    control: Control<Renovation3420FormSchema>,
    index: number,
    componentConfig: IDetailComponentRules,
    calculateOperationAmount: (index: number, editedIndex?: number, editedValue?: string) => void
) => {

    /* ********************************* Variables Globales ********************************* */
    const selectedForm = useDecisionManagementStore(state => state.selectedForm)
    const selectedDecision = useDecisionManagementStore(state => state.selectedDecision)

    const { selectedClientFundExp, setValidationErrors, validationErrors } = useClientFundExpContext()
    const { setOperationCardData } = useRenovation3420Store()

    const watchAmount = useWatch({ control, name: `operations.${index}.amount` })

    const [amountInv, setAmountInv] = useState<number>(componentConfig.showAmountInput
        ? null
        : selectedClientFundExp[componentConfig.amountType])

    /* ********************************* Declaracion de querys ********************************* */
    const { fundDecisionAccount, isFetchingFundDecisionAccount } = useGetFundDecisionAccount(selectedDecision.id)
    const { listAccountTypes, isFetchingAccountTypes } = useGetAllAccountTypes();

    /*const handleOnBlurAmount = () => {
        setOperationAmount(unFormattedStringToNumber(watchAmount))
        calculateOperationAmount(null)
    }*/

    const handleOnChange = (data: string): string => {
        setOperationAmount(unFormattedStringToNumber(data))
        calculateOperationAmount(null, index, data)
        return formatNumberSigns(data)
    }

    const setOperationAmount = (inputAmount: number) => {
        switch (selectedForm.formCatalogId) {
            case FORM_IDS.RNV_3420_TOTAL: {
                setAmountInv(selectedClientFundExp[componentConfig.amountType])
                break;
            }
            case FORM_IDS.RNV_3420_PARCIAL: {
                setAmountInv(selectedClientFundExp[componentConfig.amountType])
                break;
            }
            case FORM_IDS.RNV_3420_OTRO: {
                setAmountInv(inputAmount)
                break;
            }
        }
    }

    const updateValidationStatus = (errorType: string, newStatus: boolean, message?: string) => {
        console.log("updateValidationStatus - se registro error: ", errorType)
        setValidationErrors((prev) =>
            prev.map((item) =>
                item.index === index
                    ? {
                        ...item,
                        validations: item.validations.map((valids) =>
                            valids.errorType === errorType
                                ? !!message
                                    ? { ...valids, isValidAmount: newStatus, errorMesage: message }
                                    : { ...valids, isValidAmount: newStatus }
                                : valids
                        )
                    }
                    : item
            )
        );
    };

    /* ******************************* useEffect para validaciones ********************* */
    useEffect(() => {
        if (!watchAmount) return

        if (selectedForm.formCatalogId === FORM_IDS.RNV_3420_OTRO) {

            unFormattedStringToNumber(watchAmount) > selectedClientFundExp.netAmount
                ? updateValidationStatus("v1_net_amount", false)
                : updateValidationStatus("v1_net_amount", true)

        }

    }, [watchAmount])
    /* ******************************* useEffect  ********************* */

    useEffect(() => {
        
        setOperationCardData(index, {
            bankAccount: fundDecisionAccount ?? null,
            isWithdrawalOperation: !!componentConfig.isWithdrawalOperation,
            initialAmount: !!amountInv ? amountInv : unFormattedStringToNumber(watchAmount),
        })

    }, [fundDecisionAccount, amountInv])

    useEffect(() => {
            setValidationErrors((prev) => {
                if (prev.some((item) => item.index === index)) return prev
                return [...prev, { index: index, validations: INITIAL_VALIDATION_AMOUNTS }]
            })
        }, [])

    return {
        selectedClientFundExp,
        //handleOnBlurAmount,
        handleOnChange,
        fundDecisionAccount,
        isFetchingFundDecisionAccount,
        watchAmount,
        selectedForm,
        listAccountTypes,
        validationErrors
    }
}
