import { useEffect, useRef, useState } from "react"
import { Control, UseFormSetValue, useWatch } from "react-hook-form"
import { useClientFundExpContext } from "../../../../../provider/ClientFundExpProvider"
import { IncreaseExpansionFormSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { IDetailComponentRules, ITotalValidationErrors } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { usePreliminaryGenerateSchedule } from "modules/public-funds/modules/clients-fund-expiration/hooks/usePreliminaryGenerateSchedule"
import { CURRENCY_SYMBOL, FORM_IDS, INITIAL_VALIDATION_AMOUNTS } from "modules/public-funds/modules/clients-fund-expiration/const"
import { useIncreaseExpansionStore } from "modules/public-funds/modules/clients-fund-expiration/store/useIncreaseExpansionStore"
import { customRound, formatNumberSigns, unFormattedStringToNumber } from "modules/public-funds/utils/formatUtils"
import { useGetQuotesByFundRenovation } from "modules/public-funds/modules/clients-fund-expiration/hooks/useGetQuotesByFundRenovation"
import { useVoucherStore } from "modules/public-funds/modules/clients-fund-expiration/store/useVoucherStore"
import { useGetAmountDecisionInfo } from "modules/public-funds/modules/clients-fund-expiration/hooks/useGetAmountDecisionInfo"
import { useDecisionManagementStore } from "modules/public-funds/modules/clients-fund-expiration/store/useDecisionManagementStore"

export const useOperationIncreaseExpansionCard = (
    control: Control<IncreaseExpansionFormSchema>,
    setValue: UseFormSetValue<IncreaseExpansionFormSchema>,
    index: number,
    componentConfig: IDetailComponentRules
) => {

    /* ********************************* Variables Globales ********************************* */
    const selectedForm = useDecisionManagementStore(state => state.selectedForm)
    const { selectedClientFundExp, currentClientDecision, setValidationErrors, validationErrors } = useClientFundExpContext()
    const setOperationCardData = useIncreaseExpansionStore(state => state.setOperationCardData)
    const operationCardStoreData = useIncreaseExpansionStore(state => state.operationCardsData[index])
    const depositStore = useVoucherStore(state => state.deposits)
    const unbindDeposit = useVoucherStore(state => state.unbindDeposit)

    const isManageProccesed = currentClientDecision.investments.length > 0 || currentClientDecision.withdrawals.length > 0;

    const isFirstInvFundChangeRef = useRef<boolean>(isManageProccesed)
    const [queryAllowed, setQueryAllowed] = useState<boolean>(!(isManageProccesed))
    const queryAllowedRef = useRef<boolean>(!(isManageProccesed))
    queryAllowedRef.current = queryAllowed

    const isFirstAmountChangeRef = useRef<boolean>(isManageProccesed)
    const [queryAllowedAmount, setQueryAllowedAmount] = useState<boolean>(!(isManageProccesed))
    const queryAllowedRefAmount = useRef<boolean>(!(isManageProccesed))
    queryAllowedRefAmount.current = queryAllowedAmount

    const watchAmount = useWatch({ control, name: `operations.${index}.amount` })
    const watchInvFund = useWatch({ control, name: `operations.${index}.invFund` })

    const [amountInv, setAmountInv] = useState<number>(componentConfig.showAmountInput
        ? null
        : selectedClientFundExp[componentConfig.amountType])

    /* ********************************* Declaracion de querys ********************************* */
    const { opeInfoExpansion: opeInfoIncreaseExpansion, isFetchingOpeInfoExpansion: isFetchingOpeInfoIncreaseExpansion } =
        useGetAmountDecisionInfo(selectedClientFundExp.fundProcessId, amountInv, queryAllowed || queryAllowedAmount)
    const { generateScheduleAsync } = usePreliminaryGenerateSchedule()
    const { fundAvailableQuotes, isFetchingFundAvailableQuotes } = useGetQuotesByFundRenovation(
        String(opeInfoIncreaseExpansion?.fundCode), opeInfoIncreaseExpansion?.investmentDate)

    const opeInfoFinal = queryAllowed ? opeInfoIncreaseExpansion : operationCardStoreData?.opeInfoIncreaseExpansion

    const fondoOptions = selectedClientFundExp
        ? [{ value: String(selectedClientFundExp.fundCode), label: `${selectedClientFundExp.fundCode} - ${selectedClientFundExp.fundName}` }]
        : []
    /* ********************************* Handlers ********************************* */
    const handleGenerateSchedule = () => {
        generateScheduleAsync({ ...opeInfoFinal, codSaf: selectedClientFundExp.clientCode })
    }

    /*const handleOnBlurAmount = () => {
        
    }*/

    const handleOnChange = (data: string) : string =>  {
        setOperationAmount(unFormattedStringToNumber(data))
        return formatNumberSigns(data)
    }

    /* ********************************* src ********************************* */
    const setOperationAmount = (inputAmount: number) => {
        let finalAmount = Number(inputAmount) + Number(selectedClientFundExp[componentConfig.amountType]);
        setAmountInv(finalAmount)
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

    const isValidForm = (data: ITotalValidationErrors[]): boolean => {
        const hasInvalidAmount = data
            .some(element =>
                element.validations
                    .filter(t => t.errorType !== "v4_deposits_amount")
                    .some(v => v.isValidAmount === false)
            );

        return !hasInvalidAmount;
    }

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
            setOperationAmount(unFormattedStringToNumber(watchAmount))
            isFirstInvFundChangeRef.current = false
            return // primer cambio provino de loadDecisionDataV2, no habilitar query
        }

        if (!componentConfig.isWithdrawalOperation) {
            depositStore.forEach(t => unbindDeposit(t.id))
        }

        setQueryAllowed(true) // cambio real del usuario → habilitar query
    }, [watchInvFund])

    useEffect(() => {
        if (!amountInv) return // fondo vacío: formulario aún sin valor, ignorar

        if (isFirstAmountChangeRef.current) {
            isFirstAmountChangeRef.current = false
            return // primer cambio provino de loadDecisionDataV2, no habilitar query
        }

        setQueryAllowedAmount(true) // cambio real del usuario → habilitar query
    }, [amountInv])

    /* ************************************************* */
    useEffect(() => {
        setOperationCardData(index, {
            opeInfoIncreaseExpansion: opeInfoIncreaseExpansion ? { ...opeInfoIncreaseExpansion } : null,
            isWithdrawalOperation: !!componentConfig.isWithdrawalOperation,
            initialAmount: !!amountInv ? amountInv : unFormattedStringToNumber(watchAmount),
        })

    }, [opeInfoIncreaseExpansion])

    /* actualiza solo el initialAmount en el store cuando cambia amountInv, sin afectar los demas campos */
    useEffect(() => {
        setOperationCardData(index, {
            ...operationCardStoreData,
            isWithdrawalOperation: !!componentConfig.isWithdrawalOperation,
            initialAmount: !!amountInv ? amountInv : unFormattedStringToNumber(watchAmount),
        })

    }, [amountInv])

    /* ******************************* useEffect para validaciones ********************* */
    useEffect(() => {
        if (!opeInfoIncreaseExpansion) return

        if (!componentConfig.isWithdrawalOperation) {
            let minimunAmount = customRound(opeInfoIncreaseExpansion.minimumQuota * opeInfoIncreaseExpansion.quoteValue, 2)
            let message = `El monto debe ser mayor a ${opeInfoIncreaseExpansion.minimumQuota}
            cuotas equivalente a ${CURRENCY_SYMBOL[selectedClientFundExp.currencyId]}${minimunAmount}`

            Number(opeInfoIncreaseExpansion.purchasedQuotas) < Number(opeInfoIncreaseExpansion.minimumQuota)
                ? updateValidationStatus("v2_minimun_quote", false, message)
                : updateValidationStatus("v2_minimun_quote", true)
        }

    }, [opeInfoIncreaseExpansion])

    return {
        opeInfoIncreaseExpansion: opeInfoFinal,
        isFetchingOpeInfoIncreaseExpansion,
        selectedClientFundExp,
        handleGenerateSchedule,
        //handleOnBlurAmount,
        watchAmount,
        watchInvFund,
        validationErrors,
        fundAvailableQuotes,
        isValidForm: isValidForm(validationErrors),
        updateValidationStatus,
        fondoOptions,
        handleOnChange
    }
}
