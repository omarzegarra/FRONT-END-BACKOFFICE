import { useEffect, useRef, useState } from "react"
import { Control, UseFormSetValue, useWatch } from "react-hook-form"
import { useClientFundExpContext } from "../../../../../provider/ClientFundExpProvider"
import { RenovationSafFormSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { IDetailComponentRules, ITotalValidationErrors } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { IAvailableFundRenovResponse, IOptionsCommercialResponse } from "modules/public-funds/modules/adm-fund-expiration/interfaces/fund-expiration.interface"
import { useGetBankAccountById } from "modules/public-funds/modules/adm-fund-expiration/hooks/useGetBankAccountById"
import { useGetOperationInfoRenovationSaf } from "modules/public-funds/modules/clients-fund-expiration/hooks/useGetOperationInfoRenovationSaf"
import { usePreliminaryGenerateSchedule } from "modules/public-funds/modules/clients-fund-expiration/hooks/usePreliminaryGenerateSchedule"
import { ALL_RENOVATION_SAF_OPTIONS, CURRENCY_SYMBOL, FORM_IDS, INITIAL_VALIDATION_AMOUNTS, RENOVATION_SAF_OPTIONS, RENOVATION_SAF_TYPES } from "modules/public-funds/modules/clients-fund-expiration/const"
import { useDecisionManagementStore } from "modules/public-funds/modules/clients-fund-expiration/store/useDecisionManagementStore"
import { useRenovationSafStore } from "modules/public-funds/modules/clients-fund-expiration/store/useRenovationSafStore"
import { customRound, formatNumberSigns, unFormattedStringToNumber } from "modules/public-funds/utils/formatUtils"
import { useGetQuotesByFundRenovation } from "modules/public-funds/modules/clients-fund-expiration/hooks/useGetQuotesByFundRenovation"
import { useVoucherStore } from "modules/public-funds/modules/clients-fund-expiration/store/useVoucherStore"
import { useGetQuotesByClientAndFund } from "modules/public-funds/modules/clients-fund-expiration/hooks/useGetQuotesByClientAndFund"
import dayjs from "dayjs"

export const useOperationRenovSafCard = (
    control: Control<RenovationSafFormSchema>,
    setValue: UseFormSetValue<RenovationSafFormSchema>,
    index: number,
    componentConfig: IDetailComponentRules,
    calculateOperationAmount: (index: number, editedIndex?: number, editedValue?: string) => void,
    usedRenovationTypes: Array<string>,
    fondoOptions: IAvailableFundRenovResponse[] = []
) => {

    /* ********************************* Variables Globales ********************************* */
    const selectedForm = useDecisionManagementStore(state => state.selectedForm)
    const { selectedClientFundExp, currentClientDecision, setValidationErrors, validationErrors } = useClientFundExpContext()
    const setOperationCardData = useRenovationSafStore(state => state.setOperationCardData)
    const operationCardStoreData = useRenovationSafStore(state => state.operationCardsData[index])
    const depositStore = useVoucherStore(state => state.deposits)
    const unbindDeposit = useVoucherStore(state => state.unbindDeposit)

    const isManageProccesed = currentClientDecision.investments.length > 0 || currentClientDecision.withdrawals.length > 0;

    const isLoadDataRef = useRef<boolean>(isManageProccesed)

    const isFirstInvFundChangeRef = useRef<boolean>(isManageProccesed)
    const [queryAllowed, setQueryAllowed] = useState<boolean>(!(isManageProccesed))
    const queryAllowedRef = useRef<boolean>(!(isManageProccesed))
    queryAllowedRef.current = queryAllowed

    const isFirstAmountChangeRef = useRef<boolean>(isManageProccesed)
    const [queryAllowedAmount, setQueryAllowedAmount] = useState<boolean>(!(isManageProccesed))
    const queryAllowedRefAmount = useRef<boolean>(!(isManageProccesed))
    queryAllowedRefAmount.current = queryAllowedAmount

    const [optionSelected, setOptionSelected] = useState<IOptionsCommercialResponse>()
    const [optionSelectedInvFund, setOptionSelectedInvFund] = useState<IAvailableFundRenovResponse>()

    const watchAmount = useWatch({ control, name: `operations.${index}.amount` })
    const watchRenovationType = useWatch({ control, name: `operations.${index}.renovationType` })
    const watchInvFund = useWatch({ control, name: `operations.${index}.invFund` })
    const watchOperationAccount = useWatch({ control, name: `operations.${index}.operationAccount` })

    const [amountInv, setAmountInv] = useState<number>(componentConfig.showAmountInput
        ? null
        : selectedClientFundExp[componentConfig.amountType])

    /* ********************************* Declaracion de querys ********************************* */
    const { opeInfoRenovationSaf, isFetchingOpeInfoRenovationSaf } = useGetOperationInfoRenovationSaf(optionSelectedInvFund?.id, amountInv, queryAllowed || queryAllowedAmount)
    const { generateScheduleAsync } = usePreliminaryGenerateSchedule()
    const { bankAccount, isFetchingBankAccount } = useGetBankAccountById(Number(watchOperationAccount), true, "invesment")
    const { fundAvailableQuotes, isFetchingFundAvailableQuotes } = useGetQuotesByFundRenovation(String(opeInfoRenovationSaf?.fundCode), opeInfoRenovationSaf?.investmentDate)
    const { clientQuotes, isFetchingClientQuotes } = useGetQuotesByClientAndFund({
        codsaf: selectedClientFundExp.clientCode,
        fundCode: opeInfoRenovationSaf?.fundCode ? String(opeInfoRenovationSaf.fundCode) : undefined,
        payrollDate: dayjs().subtract(1, "day").format("YYYY-MM-DD")
    })

    const opeInfoFinal = queryAllowed ? opeInfoRenovationSaf : operationCardStoreData?.opeInfoRenovationSaf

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

    const handleOnOptionSelected = (option) => {
        const data = option?.data as IOptionsCommercialResponse;
        setValue(`operations.${index}.operationAccount`, String(data.bankAccountId))
        setOptionSelected(data)
    }

    const handleOnOptionSelectedInvFund = (option) => {
        const data = option?.data as IAvailableFundRenovResponse;
        setOptionSelectedInvFund(data)
    }

    /* ********************************* src ********************************* */
    const filteredOptions = componentConfig.showAllOperationTypes
        ? ALL_RENOVATION_SAF_OPTIONS.map(opt => ({
            ...opt,
            disabled: usedRenovationTypes.includes(opt.value)
        }))
        : RENOVATION_SAF_OPTIONS.map(opt => ({
            ...opt,
            disabled: usedRenovationTypes.includes(opt.value)
        }))


    const setOperationAmount = (inputAmount: number) => {
        switch (selectedForm.formCatalogId) {
            case FORM_IDS.RNV_SAF_TOTAL: {
                setAmountInv(selectedClientFundExp[componentConfig.amountType])
                break;
            }
            case FORM_IDS.RNV_SAF_PARCIAL: {
                setAmountInv(selectedClientFundExp[componentConfig.amountType])
                break;
            }
            case FORM_IDS.RNV_SAF_OTRO: {
                setAmountInv(inputAmount)
                break;
            }
            case FORM_IDS.RNV_SAF_INCREMENTO: {
                let finalAmount = Number(inputAmount) + Number(selectedClientFundExp[componentConfig.amountType]);
                setAmountInv(finalAmount)
                break;
            }
        }
    }

    const updateValidationStatus = (errorType: string, newStatus: boolean, message?: string) => {
        //console.log("updateValidationStatus - se registro error: ", errorType)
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
        //console.log("isValidForm", data)
        const hasInvalidAmount = data
            .some(element =>
                element.validations
                    .filter(t => t.errorType !== "v4_deposits_amount")
                    .some(v => v.isValidAmount === false)
            );

        return !hasInvalidAmount;
    }

    /* ********************************* useEffects ********************************* */

    /* ******* renderizado inicial condicional ******** */
    useEffect(() => {
        if (!watchRenovationType) return // formulario sin valor inicial, no consumir el ref

        const prev = isLoadDataRef.current
        isLoadDataRef.current = false

        if (prev) return // primer cambio provino de loadDecisionDataV2, no es interacción del usuario

        // Reinicia los datos del formulario de inversión (bursátil/extrabursátil) del card, sin afectar los campos de retiro
        setValue(`operations.${index}.invFund`, "")
        setValue(`operations.${index}.operationOption`, "")
        setValue(`operations.${index}.operationAccount`, "")
        setValue(`operations.${index}.increaseAmount`, "")
        setValue(`operations.${index}.amount`, "")

        setOptionSelectedInvFund(null)

        setAmountInv(componentConfig.showAmountInput
            ? null
            : selectedClientFundExp[componentConfig.amountType])

        setValidationErrors((prevErrors) =>
            prevErrors.map((item) =>
                item.index === index
                    ? { ...item, validations: INITIAL_VALIDATION_AMOUNTS }
                    : item
            )
        )

        if (watchRenovationType === RENOVATION_SAF_TYPES.RETIRO.ID) calculateOperationAmount(index)

    }, [watchRenovationType])

    useEffect(() => {

        if (!watchInvFund) return // fondo vacío: formulario aún sin valor, ignorar
        console.log("render en cambio fondo: ", watchInvFund)

        if (isFirstInvFundChangeRef.current) {
            setOperationAmount(unFormattedStringToNumber(watchAmount))
            isFirstInvFundChangeRef.current = false
            return // primer cambio provino de loadDecisionDataV2, no habilitar query
        }

        if (selectedForm.formCatalogId === FORM_IDS.RNV_SAF_INCREMENTO && !componentConfig.isWithdrawalOperation) {
            depositStore.forEach(t => unbindDeposit(t.id))
        }

        setQueryAllowed(true) // cambio real del usuario → habilitar query
    }, [watchInvFund])

    useEffect(() => {
        if (optionSelectedInvFund || !watchInvFund || !fondoOptions?.length) return

        const loadedFund = fondoOptions.find(fund => String(fund.availableFundCode) === String(watchInvFund))
        if (loadedFund) setOptionSelectedInvFund(loadedFund)
    }, [watchInvFund, fondoOptions, optionSelectedInvFund])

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
            opeInfoRenovationSaf: opeInfoRenovationSaf ? { ...opeInfoRenovationSaf } : null,
            optionSelected: optionSelected ?? null,
            bankAccount: bankAccount ?? null,
            isWithdrawalOperation: !!componentConfig.isWithdrawalOperation,
            initialAmount: !!amountInv ? amountInv : unFormattedStringToNumber(watchAmount),
        })

    }, [opeInfoRenovationSaf, optionSelected, bankAccount])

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
        if (!watchAmount) return

        if (selectedForm.formCatalogId === FORM_IDS.RNV_SAF_OTRO) {

            unFormattedStringToNumber(watchAmount) > selectedClientFundExp.netAmount
                ? updateValidationStatus("v1_net_amount", false)
                : updateValidationStatus("v1_net_amount", true)

        }

    }, [watchAmount])

    useEffect(() => {
        if (!opeInfoRenovationSaf || (clientQuotes === null || clientQuotes === undefined)) return

        let minimunAmount = customRound(opeInfoRenovationSaf.minimumQuota * opeInfoRenovationSaf.quoteValue, 2)
        let message = `El monto debe ser mayor a ${opeInfoRenovationSaf.minimumQuota} 
            cuotas equivalente a ${CURRENCY_SYMBOL[selectedClientFundExp.currencyId]}${minimunAmount}`

        console.log("clientQuotes", clientQuotes)

        if (clientQuotes === 0) {//si el cliente no tiene cuotas, se hace la validacion de cuota minima.
            opeInfoRenovationSaf.purchasedQuotas < opeInfoRenovationSaf.minimumQuota
                ? updateValidationStatus("v2_minimun_quote", false, message)
                : updateValidationStatus("v2_minimun_quote", true)
        } else {
            updateValidationStatus("v2_minimun_quote", true)
        }

        if (!!fundAvailableQuotes)
            if (fundAvailableQuotes.operationType !== 'S') {
                fundAvailableQuotes.quotas < opeInfoRenovationSaf.purchasedQuotas
                    ? updateValidationStatus("v3_available_quote", false)
                    : updateValidationStatus("v3_available_quote", true)
            }

    }, [opeInfoRenovationSaf, clientQuotes])

    useEffect(() => {
        if (!fundAvailableQuotes) return

        if (fundAvailableQuotes.operationType !== 'S') {
            console.log("si entra a la validacion")
            fundAvailableQuotes.quotas < opeInfoRenovationSaf.purchasedQuotas
                ? updateValidationStatus("v3_available_quote", false)
                : updateValidationStatus("v3_available_quote", true)
        }


    }, [fundAvailableQuotes])

    useEffect(() => {
        setValidationErrors((prev) => {
            if (prev.some((item) => item.index === index)) return prev
            return [...prev, { index: index, validations: INITIAL_VALIDATION_AMOUNTS }]
        })
    }, [])

    return {
        opeInfoRenovationSaf: opeInfoFinal,
        isFetchingOpeInfoRenovationSaf,
        selectedClientFundExp,
        handleGenerateSchedule,
        //handleOnBlurAmount,
        handleOnChange,
        handleOnOptionSelected,
        watchRenovationType,
        bankAccount,
        isFetchingBankAccount,
        watchAmount,
        filteredOptions,
        watchInvFund,
        validationErrors,
        fundAvailableQuotes,
        isValidForm: isValidForm(validationErrors),
        updateValidationStatus,
        handleOnOptionSelectedInvFund
    }
}
