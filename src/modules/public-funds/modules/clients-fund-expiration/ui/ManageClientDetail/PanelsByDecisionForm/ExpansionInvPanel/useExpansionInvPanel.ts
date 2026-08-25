import { useEffect, useState } from "react"
import { useForm, useFieldArray } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { expansionInvFormSchema, ExpansionInvFormSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { useClientFundExpContext } from "modules/public-funds/modules/clients-fund-expiration/provider/ClientFundExpProvider"
import { useExpansionInvStore } from "modules/public-funds/modules/clients-fund-expiration/store/useExpansionInvStore"
import { useSaveClientDecision } from "modules/public-funds/modules/clients-fund-expiration/hooks/useSaveClientDecision"
import { ICapitalClientResponse, IDetailComponentConfig, IInvestment, ITotalValidationErrors, IWithdrawal } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { FORM_IDS, OPTIONS_FUNDEXP, PROFILES_FUNDEXPIRATION, STATES_MANAGE_FUNDEXPIRATION } from "modules/public-funds/modules/clients-fund-expiration/const"
import { useDecisionManagementStore } from "modules/public-funds/modules/clients-fund-expiration/store/useDecisionManagementStore"
import { useAuthStore } from "@global/store/auth/useAuthStore"
import { customRound, formatDecimalNumber, unFormattedStringToNumber } from "modules/public-funds/utils/formatUtils"
import { toast } from "react-toastify"
import { useUpdateExpirationManageState } from "modules/public-funds/modules/clients-fund-expiration/hooks/useUpdateExpirationManageState"
import { useGetOptionsByProcess } from "modules/public-funds/modules/clients-fund-expiration/hooks/useGetOptionsByProcess"

export const useExpansionInvPanel = (componentsConfig: IDetailComponentConfig[]) => {

    /* ****************** States Globales ********************** */
    const { selectedClientFundExp, setSelectedClientFundExp, currentClientDecision,
        setCurrentClientDecision, validationErrors, setValidationErrors, profile } = useClientFundExpContext()

    const selectedForm = useDecisionManagementStore(state => state.selectedForm)
    const user = useAuthStore(state => state.user)
    const { setOperationsFormValues, setOperationCardData } = useExpansionInvStore()
    const operationsFormValues = useExpansionInvStore(state => state.operationsFormValues)
    const operationCardsData = useExpansionInvStore(state => state.operationCardsData)
    const [isSummarizeAmount, setIsSummarizeAmount] = useState<boolean>(true)


    console.log("validationErrors", validationErrors)

    const { control, handleSubmit, setValue, reset, watch, getValues, formState: { errors, isValid } } = useForm<ExpansionInvFormSchema>({
        resolver: yupResolver(expansionInvFormSchema),
        mode: "all",
        defaultValues: { operations: Array.from({ length: componentsConfig.length }, () => ({})) }
    })

    const { fields, append, remove } = useFieldArray({
        control,
        name: "operations"
    })

    const watchedOperations = watch("operations")
    const [activeConfigs, setActiveConfigs] = useState<IDetailComponentConfig[]>(componentsConfig)

    /* ****************** Declaracion de Querys ************************* */
    const { saveClientDecisionAsync } = useSaveClientDecision()
    const { updateExpirationManageStateAsync } = useUpdateExpirationManageState();
    const { listOptionsByProcess: listWithdrawalOptByProcess } = useGetOptionsByProcess(selectedClientFundExp.fundProcessId, "OPCION")

    /* ****************** Handlers ************************* */
    const handleBackPanel = async () => {
        setCurrentClientDecision(null)
        setSelectedClientFundExp(null)
        setValidationErrors([])
    }

    const handleWatchOperation = async (observation: string) => {
        await updateExpirationManageStateAsync({
            manageId: selectedClientFundExp.clientManageId,
            statusCode: Number(STATES_MANAGE_FUNDEXPIRATION.PENDING.ID),
            observation: observation
        });

        /* ************ PARA REGRESAR DE FORMULARIO A VISTA PRINCIPAL ************ */
        setSelectedClientFundExp(null)
        setCurrentClientDecision(null)
        setValidationErrors([])
    }

    const onSubmit = (_formData: ExpansionInvFormSchema) => {
        switch (profile) {
            case PROFILES_FUNDEXPIRATION.COMMERCIAL: onSubmitCommercial(_formData)
                break;
            case PROFILES_FUNDEXPIRATION.TREASURY: onSubmitTreasury()
                break;
        }
    }

    const onSubmitCommercial = (_formData: ExpansionInvFormSchema) => {
        /* **************** Validaciones Finales ************** */

        //1. AMP_OTRO - Suma de montos debe ser igual al monto neto
        let totalAmount = watchedOperations.reduce((total, current) => total + unFormattedStringToNumber(current.amount), 0)

        if (selectedForm.formCatalogId === FORM_IDS.AMP_OTRO)
            if (customRound(selectedClientFundExp.netAmount, 2) !== customRound(totalAmount, 2)) {
                setIsSummarizeAmount(false)
                return;
            } else {
                setIsSummarizeAmount(true)
            }

        //2. AMP_PARCIAL - La operacion de retiro debe tener una seleccion en opcion abono.
        if (selectedForm.formCatalogId === FORM_IDS.AMP_PARCIAL || selectedForm.formCatalogId === FORM_IDS.AMP_OTRO)
            if (!watchedOperations[1].operationOption) {
                toast.error("Debe seleccionar una opción de Abono.")
                return;
            }
        /* *************************************************** */

        const investments: IInvestment[] = []
        const withdrawals: IWithdrawal[] = []

        //console.log("operationCardsData", operationCardsData)

        operationsFormValues.forEach((op, index) => {

            const cardData = operationCardsData[index]

            if (cardData?.isWithdrawalOperation) {
                withdrawals.push({
                    withdrawalAmount: selectedForm.formCatalogId === FORM_IDS.AMP_OTRO
                        ? unFormattedStringToNumber(op.amount)
                        : cardData?.initialAmount,
                    idWithdrawalOption: Number(op.operationOption),
                    destinationAccountTypeId: Number(op.accountTypeId),
                    destinationAccount: op.accountNumber,
                    cciNumber: op.cci,
                    holderName: op.holderName,
                    bankName: op.bankName,
                    currencyCode: op.currencyId,
                    documentType: op.documentType,
                    documentNumber: op.documentNumber,
                })

            } else {
                investments.push({
                    fundCode: Number(op.invFund),
                    operationDate: cardData?.opeInfoExpansion?.investmentDate,
                    quotas: cardData?.opeInfoExpansion?.purchasedQuotas,
                    simulatedQuotaValue: cardData?.opeInfoExpansion?.quoteValue,
                    simulatedTerm: cardData?.opeInfoExpansion?.term,
                    simulatedTea: cardData?.opeInfoExpansion?.fundRate,
                    investedAmount: cardData?.opeInfoExpansion?.investmentAmount,
                    utilityDistribution: cardData?.opeInfoExpansion?.utilityDistribution,
                    minimumQuota: cardData?.opeInfoExpansion?.minimumQuota,
                    refundAmount: cardData?.opeInfoExpansion?.refundAmount,
                    deposits: []
                })
            }
        })

        /* ************** VALIDACION DE CODIGO SAB *****************/
        if (!selectedClientFundExp.clientSabCode) {
            let withdrawalBySab = withdrawals.some(w => listWithdrawalOptByProcess
                .find(op => op.id === Number(w.idWithdrawalOption))
                .optionCatalogId === OPTIONS_FUNDEXP.INTERM_SAB
            )

            if (withdrawalBySab) {
                toast.error("El cliente no tiene código SAB.")
                return;
            }
        }

        /* ************** VALIDACION DE MONEDA EN RETIRO *****************/
        if (withdrawals.length > 0) {
            let validCurrency = withdrawals.some(t => t.currencyCode === selectedClientFundExp.currencyId);

            if (!validCurrency) {
                toast.error("La moneda en retiro no coincide con la del fondo.")
                return;
            }
        }

        saveClientDecisionAsync({
            idClientDecision: selectedClientFundExp.clientManageId,
            idFundForm: selectedForm.id, // TODO: completar
            username: user,   // TODO: completar
            investments,
            withdrawals,
        })

    }

    const onSubmitTreasury = async () => {
        await updateExpirationManageStateAsync({
            manageId: selectedClientFundExp.clientManageId,
            statusCode: Number(STATES_MANAGE_FUNDEXPIRATION.CONFIRMED.ID),
            observation: ""
        });

        /* ************ PARA REGRESAR DE FORMULARIO A VISTA PRINCIPAL ************ */
        setSelectedClientFundExp(null)
        setCurrentClientDecision(null)
        setValidationErrors([])
    }

    /* ******************************************************************* */

    const calculateOperationAmount = (indexForm?: number, editedIndex?: number, editedValue?: string): void => {
        // si se invoca desde el onChange del propio input, watchedOperations aun no refleja
        // el valor recien tecleado (field.onChange corre despues de este callback) por lo que
        // se usa el valor fresco recibido del input cuando el campo editado es el 0 (monto inversion)
        const investmentAmount = editedIndex === 0 ? editedValue : watchedOperations[0]?.amount

        const acumAmount = unFormattedStringToNumber(investmentAmount)
        const result = customRound(Number(selectedClientFundExp.netAmount) - acumAmount, 2)

        //console.log("calculateOperationAmount - result", result)
        setValue(`operations.${1}.amount`, result > 0 ? formatDecimalNumber(String(result), 2) : "")

    }

    /* ****************** loadDecisionData ************************* */

    const loadDecisionDataV2 = () => {
        if (!currentClientDecision) return;

        const { investments, withdrawals } = currentClientDecision;
        const allConfigs = [...componentsConfig];
        let investmentPtr = 0;
        let isWithdrawalPtr = 0;

        const buildOpeInfo = (invOp: IInvestment): ICapitalClientResponse => ({
            fundCode: invOp.fundCode,
            term: invOp.simulatedTerm,
            fundRate: invOp.simulatedTea,
            utilityDistribution: invOp.utilityDistribution,
            minimumQuota: invOp.minimumQuota,
            investmentDate: invOp.operationDate,
            quoteValue: invOp.simulatedQuotaValue,
            capitalAmount: null,
            purchasedQuotas: invOp.quotas,
            refundAmount: invOp.refundAmount,
            investmentAmount: invOp.investedAmount,
        } as ICapitalClientResponse);

        const applyExtrabursatilCard = (index: number, invOp: IInvestment) => {
            let finalAmount = invOp.investedAmount + Number(invOp.refundAmount);

            setValue(`operations.${index}.amount`, formatDecimalNumber(String(finalAmount), 2));
            setValue(`operations.${index}.invFund`, String(invOp.fundCode));
            setOperationCardData(index, {
                opeInfoExpansion: buildOpeInfo(invOp),
                isWithdrawalOperation: false,
                initialAmount: invOp.investedAmount,
            });
        };


        const applyWithdrawalCard = (index: number, withdrawal: IWithdrawal) => {
            setValue(`operations.${index}.amount`, formatDecimalNumber(String(withdrawal.withdrawalAmount), 2));
            setValue(`operations.${index}.operationOption`, String(withdrawal.idWithdrawalOption));
            setValue(`operations.${index}.accountTypeId`, String(withdrawal.destinationAccountTypeId));
            setValue(`operations.${index}.accountNumber`, withdrawal.destinationAccount);
            setValue(`operations.${index}.cci`, withdrawal.cciNumber);
            setValue(`operations.${index}.holderName`, withdrawal.holderName);
            setValue(`operations.${index}.bankName`, withdrawal.bankName);
            setValue(`operations.${index}.currencyId`, withdrawal.currencyCode);
            setValue(`operations.${index}.documentType`, withdrawal.documentType);
            setValue(`operations.${index}.documentNumber`, withdrawal.documentNumber);
            setOperationCardData(index, {
                opeInfoExpansion: null,
                isWithdrawalOperation: true,
                initialAmount: withdrawal.withdrawalAmount,
            });
        };

        allConfigs.forEach((config, index) => {
            if (config.componentRules.isWithdrawalOperation) {
                const withdrawal = withdrawals[isWithdrawalPtr++];
                if (!withdrawal) return;
                applyWithdrawalCard(index, withdrawal);

            } else {
                const invOperation = investments[investmentPtr++];
                applyExtrabursatilCard(index, invOperation);
            }
        });

    };


    /* ****************** useEffects ************************* */

    useEffect(() => {
        if (currentClientDecision.investments.length === 0 || currentClientDecision.withdrawals.length === 0)
            return;

        loadDecisionDataV2();
    }, [currentClientDecision]);

    useEffect(() => {
        setOperationsFormValues(watchedOperations ?? [])
        calculateOperationAmount(null)
    }, [watchedOperations])


    const isValidForm = (data: ITotalValidationErrors[]): boolean => {
        const hasInvalidAmount = data.some(element =>
            element.validations.some(v => v.isValidAmount === false)
        );

        return !hasInvalidAmount;
    }

    return {
        control,
        setValue,
        fields,
        append,
        remove,
        handleSubmit: handleSubmit(onSubmit),
        activeConfigs,
        calculateOperationAmount,
        getValues,
        handleBackPanel,
        isValidForm: isValidForm(validationErrors),
        isSummarizeAmount,
        isValid,
        errors,
        profile,
        handleWatchOperation
    }
}
