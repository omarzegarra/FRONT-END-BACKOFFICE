import { useEffect } from "react"
import { useForm, useFieldArray } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { increaseExpansionFormSchema, IncreaseExpansionFormSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { useClientFundExpContext } from "modules/public-funds/modules/clients-fund-expiration/provider/ClientFundExpProvider"
import { useIncreaseExpansionStore } from "modules/public-funds/modules/clients-fund-expiration/store/useIncreaseExpansionStore"
import { useSaveClientDecision } from "modules/public-funds/modules/clients-fund-expiration/hooks/useSaveClientDecision"
import { ICapitalClientResponse, IDetailComponentConfig, IInvestment, ITotalValidationErrors, IWithdrawal } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { OPTIONS_FUNDEXP, PROFILES_FUNDEXPIRATION, RENOVATION_SAF_TYPES, STATES_MANAGE_FUNDEXPIRATION } from "modules/public-funds/modules/clients-fund-expiration/const"
import { useDecisionManagementStore } from "modules/public-funds/modules/clients-fund-expiration/store/useDecisionManagementStore"
import { useAuthStore } from "@global/store/auth/useAuthStore"
import { formatDecimalNumber, unFormattedStringToNumber } from "modules/public-funds/utils/formatUtils"
import { useVoucherStore } from "modules/public-funds/modules/clients-fund-expiration/store/useVoucherStore"
import { useDeleteVoucherByIds } from "modules/public-funds/modules/clients-fund-expiration/hooks/useDeleteVoucherByIds"
import { useUpdateExpirationManageState } from "modules/public-funds/modules/clients-fund-expiration/hooks/useUpdateExpirationManageState"
import { useGetOptionsByProcess } from "modules/public-funds/modules/clients-fund-expiration/hooks/useGetOptionsByProcess"
import { toast } from "react-toastify"

export const useIncreaseExpansionPanel = (componentsConfig: IDetailComponentConfig[]) => {

    /* ****************** States Globales ********************** */
    const { selectedClientFundExp, setSelectedClientFundExp, currentClientDecision,
        setCurrentClientDecision, validationErrors, setValidationErrors, profile } = useClientFundExpContext()

    const selectedForm = useDecisionManagementStore(state => state.selectedForm)
    const depositsStore = useVoucherStore(state => state.deposits)
    const pushDeposit = useVoucherStore(state => state.pushDeposit)
    const resetDeposits = useVoucherStore(state => state.resetDeposits)
    const user = useAuthStore(state => state.user)
    const { setOperationsFormValues, setOperationCardData } = useIncreaseExpansionStore()
    const operationsFormValues = useIncreaseExpansionStore(state => state.operationsFormValues)
    const operationCardsData = useIncreaseExpansionStore(state => state.operationCardsData)

    const { control, handleSubmit, setValue, watch, formState: { errors, isValid } } = useForm<IncreaseExpansionFormSchema>({
        resolver: yupResolver(increaseExpansionFormSchema),
        mode: "all",
        defaultValues: { operations: Array.from({ length: componentsConfig.length }, () => ({})) }
    })

    const { fields } = useFieldArray({
        control,
        name: "operations"
    })

    const watchedOperations = watch("operations")

    /* ****************** Declaracion de Querys ************************* */
    const { saveClientDecisionAsync } = useSaveClientDecision()
    const { deleteVoucherByIdsAsync } = useDeleteVoucherByIds()
    const { updateExpirationManageStateAsync } = useUpdateExpirationManageState();
    const { listOptionsByProcess: listWithdrawalOptByProcess } = useGetOptionsByProcess(selectedClientFundExp.fundProcessId, "OPCION")

    /* ****************** Handlers ************************* */
    const handleBackPanel = async () => {
        if (depositsStore.length > 0) {
            let depositsToDelete = depositsStore
                .filter(d => !d.noDelete)
                .map(d => d.id)

            if (currentClientDecision?.investments.length > 0 && currentClientDecision?.investments[0].deposits.length > 0) {
                const currentDeposits = currentClientDecision.investments[0].deposits;
                const existingDepositIds = new Set(currentDeposits.map(c => c.id));

                depositsToDelete = depositsToDelete.filter(id => !existingDepositIds.has(id));
            }

            if (depositsToDelete.length > 0) await deleteVoucherByIdsAsync(depositsToDelete)

            resetDeposits()
        }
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
        resetDeposits()
    }

    const onSubmit = (_formData: IncreaseExpansionFormSchema) => {
        switch (profile) {
            case PROFILES_FUNDEXPIRATION.COMMERCIAL: onSubmitCommercial(_formData)
                break;
            case PROFILES_FUNDEXPIRATION.TREASURY: onSubmitTreasury()
                break;
        }
    }

    const onSubmitCommercial = (_formData: IncreaseExpansionFormSchema) => {

        const investments: IInvestment[] = []
        const withdrawals: IWithdrawal[] = []

        operationsFormValues.forEach((op, index) => {

            const cardData = operationCardsData[index]

            if (cardData?.isWithdrawalOperation) {
                withdrawals.push({
                    withdrawalAmount: cardData.initialAmount,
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
                    assetType: RENOVATION_SAF_TYPES.EXTRABURSATIL.ID,
                    fundCode: Number(op.invFund),
                    operationDate: cardData?.opeInfoIncreaseExpansion?.investmentDate,
                    quotas: cardData?.opeInfoIncreaseExpansion?.purchasedQuotas,
                    simulatedQuotaValue: cardData?.opeInfoIncreaseExpansion?.quoteValue,
                    simulatedTerm: cardData?.opeInfoIncreaseExpansion?.term,
                    simulatedTea: cardData?.opeInfoIncreaseExpansion?.fundRate,
                    investedAmount: cardData?.opeInfoIncreaseExpansion?.investmentAmount,
                    utilityDistribution: cardData?.opeInfoIncreaseExpansion?.utilityDistribution,
                    minimumQuota: cardData?.opeInfoIncreaseExpansion?.minimumQuota,
                    incrementAmount: unFormattedStringToNumber(op.amount), //aplica solo para forma incremento
                    refundAmount: cardData?.opeInfoIncreaseExpansion?.refundAmount,
                    deposits: depositsStore //aplica solo para forma incremento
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
            idFundForm: selectedForm.id,
            username: user,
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
        resetDeposits()
    }

    /* ****************** loadDecisionData ************************* */

    const loadDecisionData = () => {
        if (!currentClientDecision) return;

        const { investments, withdrawals } = currentClientDecision;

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

        const invOperation = investments[0];
        if (invOperation) {
            setValue(`operations.0.amount`, formatDecimalNumber(String(invOperation.incrementAmount), 2));
            setValue(`operations.0.invFund`, String(invOperation.fundCode));
            setValue(`operations.0.increaseAmount`, formatDecimalNumber(String(invOperation.incrementAmount), 2));
            setOperationCardData(0, {
                opeInfoIncreaseExpansion: buildOpeInfo(invOperation),
                isWithdrawalOperation: false,
                initialAmount: invOperation.investedAmount,
            });
            invOperation.deposits.forEach(d => pushDeposit(d.id));
        }

        const withdrawal = withdrawals[0];
        if (withdrawal) {
            setValue(`operations.1.amount`, formatDecimalNumber(String(withdrawal.withdrawalAmount), 2));
            setValue(`operations.1.operationOption`, String(withdrawal.idWithdrawalOption));
            setValue(`operations.1.accountTypeId`, String(withdrawal.destinationAccountTypeId));
            setValue(`operations.1.accountNumber`, withdrawal.destinationAccount);
            setValue(`operations.1.cci`, withdrawal.cciNumber);
            setValue(`operations.1.holderName`, withdrawal.holderName);
            setValue(`operations.1.bankName`, withdrawal.bankName);
            setValue(`operations.1.currencyId`, withdrawal.currencyCode);
            setValue(`operations.1.documentType`, withdrawal.documentType);
            setValue(`operations.1.documentNumber`, withdrawal.documentNumber);
            setOperationCardData(1, {
                opeInfoIncreaseExpansion: null,
                isWithdrawalOperation: true,
                initialAmount: withdrawal.withdrawalAmount,
            });
        }
    };

    /* ****************** useEffects ************************* */
    useEffect(() => {
        if (!(currentClientDecision.investments.length > 0 || currentClientDecision.withdrawals.length > 0)) return;
        loadDecisionData();
    }, [currentClientDecision]);

    useEffect(() => {
        setOperationsFormValues(watchedOperations ?? [])
    }, [watchedOperations])

    const isValidForm = (data: ITotalValidationErrors[]): boolean => {
        const hasInvalidAmount = data.some(element =>
            element.validations.some(v => v.isValidAmount === false)
        );

        return !hasInvalidAmount;
    }

    return {
        control, setValue, fields, handleSubmit: handleSubmit(onSubmit),
        handleBackPanel, isValidForm: isValidForm(validationErrors), isValid,
        errors, profile, handleWatchOperation
    }
}
