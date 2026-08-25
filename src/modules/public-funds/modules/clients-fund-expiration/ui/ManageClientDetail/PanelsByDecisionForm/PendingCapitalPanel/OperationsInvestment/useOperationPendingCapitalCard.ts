import { useEffect, useRef, useState } from "react"
import { Control, UseFormSetValue, useWatch } from "react-hook-form"
import { useClientFundExpContext } from "../../../../../provider/ClientFundExpProvider"
import { PendingCapitalFormSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { IDetailComponentRules } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { CURRENCY_SYMBOL, INITIAL_VALIDATION_AMOUNTS } from "modules/public-funds/modules/clients-fund-expiration/const"
import { usePendingCapitalStore } from "modules/public-funds/modules/clients-fund-expiration/store/usePendingCapitalStore"
import { customRound, formatNumberSigns, unFormattedStringToNumber } from "modules/public-funds/utils/formatUtils"
import { useGetAmountDecisionInfo } from "modules/public-funds/modules/clients-fund-expiration/hooks/useGetAmountDecisionInfo"
import { usePreliminaryGenerateSchedule } from "modules/public-funds/modules/clients-fund-expiration/hooks/usePreliminaryGenerateSchedule"

export const useOperationPendingCapitalCard = (
    control: Control<PendingCapitalFormSchema>,
    setValue: UseFormSetValue<PendingCapitalFormSchema>,
    index: number,
    componentConfig: IDetailComponentRules,
    calculateOperationAmount: (index: number, editedIndex?: number, editedValue?: string) => void
) => {

    /* ********************************* Variables Globales ********************************* */
    const { selectedClientFundExp, currentClientDecision, setValidationErrors, validationErrors } = useClientFundExpContext()
    const setOperationCardData = usePendingCapitalStore(state => state.setOperationCardData)
    const operationCardStoreData = usePendingCapitalStore(state => state.operationCardsData[index])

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
    const { opeInfoExpansion: opeInfoPendingCapital, isFetchingOpeInfoExpansion: isFetchingOpeInfoPendingCapital } = useGetAmountDecisionInfo(
        selectedClientFundExp.fundProcessId, amountInv, queryAllowed)
    const { generateScheduleAsync } = usePreliminaryGenerateSchedule()

    const opeInfoFinal = queryAllowed ? opeInfoPendingCapital : operationCardStoreData?.opeInfoPendingCapital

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
    const setOperationAmount = (_inputAmount: number) => {
        setAmountInv(selectedClientFundExp[componentConfig.amountType])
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
    // de que el efecto de v2_minimun_quote intente actualizarla.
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

        if (isFirstInvFundChangeRef.current) {
            isFirstInvFundChangeRef.current = false
            return // primer cambio provino de loadDecisionDataV2, no habilitar query
        }

        setQueryAllowed(true) // cambio real del usuario → habilitar query
    }, [watchInvFund, amountInv])

    /* ************************************************* */

    useEffect(() => {
        setOperationCardData(index, {
            opeInfoPendingCapital: opeInfoPendingCapital ? { ...opeInfoPendingCapital } : null,
            isWithdrawalOperation: !!componentConfig.isWithdrawalOperation,
            initialAmount: !!amountInv ? amountInv : unFormattedStringToNumber(watchAmount),
        })

    }, [opeInfoPendingCapital, amountInv])

    useEffect(() => {
        if (!opeInfoPendingCapital) return

        if (!componentConfig.isWithdrawalOperation) {
            let minimunAmount = customRound(opeInfoPendingCapital.minimumQuota * opeInfoPendingCapital.quoteValue, 2)
            let message = `El monto debe ser mayor a ${opeInfoPendingCapital.minimumQuota}
            cuotas equivalente a ${CURRENCY_SYMBOL[selectedClientFundExp.currencyId]}${minimunAmount}`

            Number(opeInfoPendingCapital.purchasedQuotas) < Number(opeInfoPendingCapital.minimumQuota)
                ? updateValidationStatus("v2_minimun_quote", false, message)
                : updateValidationStatus("v2_minimun_quote", true)
        }

    }, [opeInfoPendingCapital])


    return {
        opeInfoPendingCapital: opeInfoFinal,
        isFetchingOpeInfoPendingCapital,
        selectedClientFundExp,
        handleGenerateSchedule,
        //handleOnBlurAmount,
        handleOnChange,
        watchAmount,
        validationErrors,
        fondoOptions
    }
}
