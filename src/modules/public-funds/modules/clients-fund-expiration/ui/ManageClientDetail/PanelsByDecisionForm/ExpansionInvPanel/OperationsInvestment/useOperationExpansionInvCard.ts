import { useEffect, useRef, useState } from "react"
import { Control, UseFormSetValue, useWatch } from "react-hook-form"
import { useClientFundExpContext } from "../../../../../provider/ClientFundExpProvider"
import { ExpansionInvFormSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { IDetailComponentRules } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { CURRENCY_SYMBOL, FORM_IDS, INITIAL_VALIDATION_AMOUNTS } from "modules/public-funds/modules/clients-fund-expiration/const"
import { useDecisionManagementStore } from "modules/public-funds/modules/clients-fund-expiration/store/useDecisionManagementStore"
import { useExpansionInvStore } from "modules/public-funds/modules/clients-fund-expiration/store/useExpansionInvStore"
import { customRound, formatNumberSigns, unFormattedStringToNumber } from "modules/public-funds/utils/formatUtils"
import { useGetAmountDecisionInfo } from "modules/public-funds/modules/clients-fund-expiration/hooks/useGetAmountDecisionInfo"
import { usePreliminaryGenerateSchedule } from "modules/public-funds/modules/clients-fund-expiration/hooks/usePreliminaryGenerateSchedule"

export const useOperationExpansionInvCard = (
    control: Control<ExpansionInvFormSchema>,
    setValue: UseFormSetValue<ExpansionInvFormSchema>,
    index: number,
    componentConfig: IDetailComponentRules,
    calculateOperationAmount: (index: number, editedIndex?: number, editedValue?: string) => void
) => {

    /* ********************************* Variables Globales ********************************* */
    const selectedForm = useDecisionManagementStore(state => state.selectedForm)
    const { selectedClientFundExp, currentClientDecision, setValidationErrors, validationErrors } = useClientFundExpContext()
    const setOperationCardData = useExpansionInvStore(state => state.setOperationCardData)
    const operationCardStoreData = useExpansionInvStore(state => state.operationCardsData[index])

    const isManageProccesed = currentClientDecision.investments.length > 0 || currentClientDecision.withdrawals.length > 0;

    const isFirstInvFundChangeRef = useRef<boolean>(isManageProccesed)
    const [queryAllowed, setQueryAllowed] = useState<boolean>(!(isManageProccesed))
    const queryAllowedRef = useRef<boolean>(!(isManageProccesed))
    queryAllowedRef.current = queryAllowed

    const watchAmount = useWatch({ control, name: `operations.${index}.amount` })
    const watchInvFund = useWatch({ control, name: `operations.${index}.invFund` })

    const [amountInv, setAmountInv] = useState<number>(componentConfig.showAmountInput
        ? null
        : selectedClientFundExp[componentConfig.amountType])

    /* ********************************* Declaracion de querys ********************************* */
    const { opeInfoExpansion, isFetchingOpeInfoExpansion } = useGetAmountDecisionInfo(
        selectedClientFundExp.fundProcessId, amountInv, queryAllowed)
    const { generateScheduleAsync } = usePreliminaryGenerateSchedule()

    const opeInfoFinal = queryAllowed ? opeInfoExpansion : operationCardStoreData?.opeInfoExpansion

    /* ********************************* Handlers ********************************* */
    const handleGenerateSchedule = () => {
        generateScheduleAsync({ ...opeInfoFinal, codSaf: selectedClientFundExp.clientCode })
    }

    /*const handleOnBlurAmount = () => {
        setOperationAmount(unFormattedStringToNumber(watchAmount))
        calculateOperationAmount(null)
    }*/

    const handleOnChange = (data: string): string => {
        setOperationAmount(unFormattedStringToNumber(data))
        calculateOperationAmount(null, index, data)
        return formatNumberSigns(data)
    }

    /* ********************************* src ********************************* */
    const setOperationAmount = (inputAmount: number) => {
        switch (selectedForm.formCatalogId) {
            case FORM_IDS.AMP_PARCIAL: {
                setAmountInv(selectedClientFundExp[componentConfig.amountType])
                break;
            }
            case FORM_IDS.AMP_OTRO: {
                setAmountInv(inputAmount)
                break;
            }
        }
    }

    const updateValidationStatus = (errorType: string, newStatus: boolean, message?: string) => {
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

    const fondoOptions = selectedClientFundExp
        ? [{ value: String(selectedClientFundExp.fundCode), label: `${selectedClientFundExp.fundCode} - ${selectedClientFundExp.fundName}` }]
        : []

    /* ********************************* useEffects ********************************* */

    // Debe ejecutarse primero: crea la entrada de validaciones para este index antes
    // de que los efectos de v1_net_amount / v2_minimun_quote intenten actualizarla.
    useEffect(() => {
        setValidationErrors((prev) => {
            if (prev.some((item) => item.index === index)) return prev
            return [...prev, { index: index, validations: INITIAL_VALIDATION_AMOUNTS }]
        })

        if (selectedClientFundExp) {
            setValue(`operations.${index}.invFund`, String(selectedClientFundExp.fundCode))
        }

    }, [])

    useEffect(() => {

        if (!watchInvFund) return // fondo vacío: formulario aún sin valor, ignorar
        //console.log("render en cambio fondo: ", watchInvFund)

        if (isFirstInvFundChangeRef.current) {
            //setOperationAmount(unFormattedStringToNumber(watchAmount))
            isFirstInvFundChangeRef.current = false
            return // primer cambio provino de loadDecisionDataV2, no habilitar query
        }

        setQueryAllowed(true) // cambio real del usuario → habilitar query
    }, [watchInvFund, amountInv])

    /* ************************************************* */

    useEffect(() => {
        setOperationCardData(index, {
            opeInfoExpansion: opeInfoExpansion ? { ...opeInfoExpansion } : null,
            isWithdrawalOperation: !!componentConfig.isWithdrawalOperation,
            initialAmount: !!amountInv ? amountInv : unFormattedStringToNumber(watchAmount),
        })

    }, [opeInfoExpansion, amountInv])

    /* ******************************* useEffect para validaciones ********************* */
    useEffect(() => {
        if (!watchAmount) return

        if (selectedForm.formCatalogId === FORM_IDS.AMP_OTRO) {

            unFormattedStringToNumber(watchAmount) > selectedClientFundExp.netAmount
                ? updateValidationStatus("v1_net_amount", false)
                : updateValidationStatus("v1_net_amount", true)

        }

    }, [watchAmount])

    useEffect(() => {
        if (!opeInfoExpansion) return

        if (!componentConfig.isWithdrawalOperation) {
            let minimunAmount = customRound(opeInfoExpansion.minimumQuota * opeInfoExpansion.quoteValue, 2)
            let message = `El monto debe ser mayor a ${opeInfoExpansion.minimumQuota} 
                cuotas equivalente a ${CURRENCY_SYMBOL[selectedClientFundExp.currencyId]}${minimunAmount}`

            Number(opeInfoExpansion.purchasedQuotas) < Number(opeInfoExpansion.minimumQuota)
                ? updateValidationStatus("v2_minimun_quote", false, message)
                : updateValidationStatus("v2_minimun_quote", true)
        }

    }, [opeInfoExpansion])


    return {
        opeInfoExpansion: opeInfoFinal,
        isFetchingOpeInfoExpansion,
        selectedClientFundExp,
        handleGenerateSchedule,
        //handleOnBlurAmount,
        handleOnChange,
        watchAmount,
        validationErrors,
        selectedForm,
        fondoOptions
    }
}
