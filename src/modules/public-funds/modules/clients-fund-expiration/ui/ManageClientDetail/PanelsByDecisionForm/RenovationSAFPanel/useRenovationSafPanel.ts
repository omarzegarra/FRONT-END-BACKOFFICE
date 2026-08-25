import { useEffect, useState } from "react"
import { useForm, useFieldArray } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { renovationSafFormSchema, RenovationSafFormSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { useGetOptionsByProcess } from "modules/public-funds/modules/clients-fund-expiration/hooks/useGetOptionsByProcess"
import { useClientFundExpContext } from "modules/public-funds/modules/clients-fund-expiration/provider/ClientFundExpProvider"
import { useGetRenovationAvailableFund } from "modules/public-funds/modules/clients-fund-expiration/hooks/useGetRenovationAvailableFund"
import { useRenovationSafStore } from "modules/public-funds/modules/clients-fund-expiration/store/useRenovationSafStore"
import { useSaveClientDecision } from "modules/public-funds/modules/clients-fund-expiration/hooks/useSaveClientDecision"
import { ICapitalClientResponse, IDetailComponentConfig, IInvestment, ITotalValidationErrors, IWithdrawal } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { FORM_IDS, OPTIONS_FUNDEXP, PROFILES_FUNDEXPIRATION, RENOVATION_SAF_TYPES, STATES_MANAGE_FUNDEXPIRATION } from "modules/public-funds/modules/clients-fund-expiration/const"
import { useDecisionManagementStore } from "modules/public-funds/modules/clients-fund-expiration/store/useDecisionManagementStore"
import { useAuthStore } from "@global/store/auth/useAuthStore"
import { customRound, formatDecimalNumber, unFormattedStringToNumber } from "modules/public-funds/utils/formatUtils"
import { useVoucherStore } from "modules/public-funds/modules/clients-fund-expiration/store/useVoucherStore"
import { useDeleteVoucherByIds } from "modules/public-funds/modules/clients-fund-expiration/hooks/useDeleteVoucherByIds"
import { toast } from "react-toastify"
import { useUpdateExpirationManageState } from "modules/public-funds/modules/clients-fund-expiration/hooks/useUpdateExpirationManageState"

export const useRenovationSafPanel = (componentsConfig: IDetailComponentConfig[]) => {
    const MAX_OPERATIONS = 3

    /* ****************** States Globales ********************** */
    const { selectedClientFundExp, currentFundProcess, setSelectedClientFundExp, currentClientDecision,
        setCurrentClientDecision, validationErrors, setValidationErrors, profile } = useClientFundExpContext()

    const selectedDecision = useDecisionManagementStore(state => state.selectedDecision)
    const selectedForm = useDecisionManagementStore(state => state.selectedForm)
    const depositsStore = useVoucherStore(state => state.deposits)
    const pushDeposit = useVoucherStore(state => state.pushDeposit)
    const resetDeposits = useVoucherStore(state => state.resetDeposits)
    const user = useAuthStore(state => state.user)
    const { setOperationsFormValues, setOperationCardData } = useRenovationSafStore()
    const operationsFormValues = useRenovationSafStore(state => state.operationsFormValues)
    const operationCardsData = useRenovationSafStore(state => state.operationCardsData)
    const [isSummarizeAmount, setIsSummarizeAmount] = useState<boolean>(true)

    const { control, handleSubmit, setValue, reset, watch, getValues, formState: { errors, isValid } } = useForm<RenovationSafFormSchema>({
        resolver: yupResolver(renovationSafFormSchema),
        mode: "all",
        defaultValues: { operations: Array.from({ length: componentsConfig.length }, () => ({ renovationType: "" })) }
    })

    const { fields, append, remove } = useFieldArray({
        control,
        name: "operations"
    })

    const watchedOperations = watch("operations")
    const [activeConfigs, setActiveConfigs] = useState<IDetailComponentConfig[]>(componentsConfig)
    const canAddOperation = activeConfigs.length < MAX_OPERATIONS

    /* ****************** Declaracion de Querys ************************* */
    const { listOptionsByProcess, isFetchingOptionsByProcess } = useGetOptionsByProcess(selectedClientFundExp.fundProcessId, "OPCION_RNV_SAF")
    const { listOptionsByProcess: listWithdrawalOptByProcess } = useGetOptionsByProcess(selectedClientFundExp.fundProcessId, "OPCION")
    const { listAvailableFunds, isFetchingListAvailableFunds } = useGetRenovationAvailableFund(selectedDecision.id)
    const { saveClientDecisionAsync } = useSaveClientDecision()
    const { deleteVoucherByIdsAsync } = useDeleteVoucherByIds()
    const { updateExpirationManageStateAsync } = useUpdateExpirationManageState();

    /* ****************** Handlers ************************* */
    const handleAddOperation = () => {
        if (canAddOperation) {
            let componenteConfig = {
                ...componentsConfig[componentsConfig.length - 1],
                componentRules: { ...componentsConfig[componentsConfig.length - 1].componentRules }
            }
            componenteConfig.componentRules["title1"] = "IMPORTE 3 - OTRO"
            componenteConfig.componentRules["showDeleteCardButton"] = true

            setActiveConfigs(prev => [...prev, componenteConfig])
            append({ renovationType: "2", amount: "" })
        }
    }

    const handleBackPanel = async () => {
        if (depositsStore.length > 0) {
            console.log("depositsStore", depositsStore);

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

    const handleDeleteOperation = () => {
        remove(activeConfigs.length - 1)
        setActiveConfigs(prev => prev.slice(0, -1))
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

    const onSubmit = (_formData: RenovationSafFormSchema) => {
        switch (profile) {
            case PROFILES_FUNDEXPIRATION.COMMERCIAL: onSubmitCommercial(_formData)
                break;
            case PROFILES_FUNDEXPIRATION.TREASURY: onSubmitTreasury()
                break;
        }

    }

    const onSubmitCommercial = (_formData: RenovationSafFormSchema) => {
        /* **************** Validaciones Finales ************** */
        //1. RNV_SAF_OTRO - Suma de montos debe ser igual al monto neto
        let totalAmount = watchedOperations.reduce((total, current) => total + unFormattedStringToNumber(current.amount), 0)

        if (selectedForm.formCatalogId === FORM_IDS.RNV_SAF_OTRO)
            if (customRound(selectedClientFundExp.netAmount, 2) !== customRound(totalAmount, 2)) {
                setIsSummarizeAmount(false)
                return;
            } else {
                setIsSummarizeAmount(true)
            }

        //2. La operacion de retiro debe tener una seleccion en opcion abono.
        if (selectedForm.formCatalogId === FORM_IDS.RNV_SAF_PARCIAL || selectedForm.formCatalogId === FORM_IDS.RNV_SAF_INCREMENTO)
            if (!watchedOperations[1].operationOption) {
                toast.error("Debe seleccionar una opción de Abono.")
                return;
            }

        //3. RNV_SAF_OTRO - Para un card que tenga renovationType = Retiro, debe tener una seleccion en opcion abono.            
        if (selectedForm.formCatalogId === FORM_IDS.RNV_SAF_OTRO)
            if (watchedOperations.some(op => op.renovationType === RENOVATION_SAF_TYPES.RETIRO.ID && !op.operationOption)) {
                toast.error("Debe seleccionar una opción de Abono.")
                return;
            }
        /* *************************************************** */


        const investments: IInvestment[] = []
        const withdrawals: IWithdrawal[] = []

        console.log("operationCardsData", operationCardsData);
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

                if (op.renovationType.trim() === "" && selectedForm.formCatalogId === FORM_IDS.RNV_SAF_INCREMENTO) {

                    investments.push({
                        assetType: RENOVATION_SAF_TYPES.EXTRABURSATIL.ID,
                        fundCode: Number(op.invFund),
                        operationDate: cardData?.opeInfoRenovationSaf?.investmentDate,
                        quotas: cardData?.opeInfoRenovationSaf?.purchasedQuotas,
                        simulatedQuotaValue: cardData?.opeInfoRenovationSaf?.quoteValue,
                        simulatedTerm: cardData?.opeInfoRenovationSaf?.term,
                        simulatedTea: cardData?.opeInfoRenovationSaf?.fundRate,
                        investedAmount: cardData?.opeInfoRenovationSaf?.investmentAmount,
                        utilityDistribution: cardData?.opeInfoRenovationSaf?.utilityDistribution,
                        minimumQuota: cardData?.opeInfoRenovationSaf?.minimumQuota,
                        incrementAmount: unFormattedStringToNumber(op.amount), //aplica solo para forma incremento
                        refundAmount: cardData?.opeInfoRenovationSaf?.refundAmount,
                        deposits: depositsStore //aplica solo para forma incremento
                    })

                } else {
                    console.log("cardData index " + index, cardData)

                    switch (op.renovationType) {
                        case RENOVATION_SAF_TYPES.EXTRABURSATIL.ID: {
                            investments.push({
                                assetType: op.renovationType,
                                fundCode: Number(op.invFund),
                                operationDate: cardData?.opeInfoRenovationSaf?.investmentDate,
                                quotas: cardData?.opeInfoRenovationSaf?.purchasedQuotas,
                                simulatedQuotaValue: cardData?.opeInfoRenovationSaf?.quoteValue,
                                simulatedTerm: cardData?.opeInfoRenovationSaf?.term,
                                simulatedTea: cardData?.opeInfoRenovationSaf?.fundRate,
                                investedAmount: cardData?.opeInfoRenovationSaf?.investmentAmount,
                                utilityDistribution: cardData?.opeInfoRenovationSaf?.utilityDistribution,
                                minimumQuota: cardData?.opeInfoRenovationSaf?.minimumQuota,
                                //incrementAmount: Number(op.amount), //aplica solo para forma incremento
                                refundAmount: cardData?.opeInfoRenovationSaf?.refundAmount,
                                deposits: [] //aplica solo para forma incremento
                            })
                            break;
                        }
                        case RENOVATION_SAF_TYPES.BURSATIL.ID: {
                            investments.push({
                                assetType: op.renovationType,
                                operationDate: currentFundProcess?.investmentDate,
                                investedAmount: cardData?.initialAmount,
                                //incrementAmount: Number(op.amount),//aplica solo para forma incremento
                                institutionalAccountId: String(cardData.bankAccount.id),
                                deposits: [] //aplica solo para forma incremento
                            })
                            break;
                        }
                        case RENOVATION_SAF_TYPES.RETIRO.ID: {
                            withdrawals.push({
                                withdrawalAmount: unFormattedStringToNumber(op.amount),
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
                            break;
                        }

                        default: {
                            investments.push({
                                assetType: op.renovationType,
                                fundCode: Number(op.invFund),
                                operationDate: cardData?.opeInfoRenovationSaf?.investmentDate,
                                quotas: cardData?.opeInfoRenovationSaf?.purchasedQuotas,
                                simulatedQuotaValue: cardData?.opeInfoRenovationSaf?.quoteValue,
                                simulatedTerm: cardData?.opeInfoRenovationSaf?.term,
                                simulatedTea: cardData?.opeInfoRenovationSaf?.fundRate,
                                utilityDistribution: cardData?.opeInfoRenovationSaf?.utilityDistribution,
                                minimumQuota: cardData?.opeInfoRenovationSaf?.minimumQuota,
                                investedAmount: cardData?.opeInfoRenovationSaf?.investmentAmount,
                                incrementAmount: Number(op.amount), //aplica solo para forma incremento
                                refundAmount: cardData?.opeInfoRenovationSaf?.refundAmount,
                                deposits: [] //aplica solo para forma incremento
                            })
                            break;
                        }
                    }
                }



            }
        })

        /* ************** VALIDACION DE CODIGO SAB *****************/
        if (!selectedClientFundExp.clientSabCode) {
            let sabInvestment = investments.some(t => t.assetType === RENOVATION_SAF_TYPES.BURSATIL.ID);
            let withdrawalBySab = withdrawals.some(w => listWithdrawalOptByProcess
                .find(op => op.id === Number(w.idWithdrawalOption))
                .optionCatalogId === OPTIONS_FUNDEXP.INTERM_SAB
            )

            if (sabInvestment || withdrawalBySab) {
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
        resetDeposits()
    }

    /* ******************************************************************* */

    const calculateOperationAmount = (indexForm?: number, editedIndex?: number, editedValue?: string): void => {
        let acumAmount = 0;

        const operations = editedIndex != null
            ? watchedOperations.map((op, i) => i === editedIndex ? { ...op, amount: editedValue } : op)
            : watchedOperations

        if (indexForm !== null) {
            operations.forEach((element, i) => {
                if (i !== indexForm)
                    acumAmount += Number(unFormattedStringToNumber(element.amount) ?? 0)
            });

            const result = customRound(Number(selectedClientFundExp.netAmount) - acumAmount, 2)
            setValue(`operations.${indexForm}.amount`, result > 0 ? formatDecimalNumber(String(result), 2) : "")

        } else {
            const withdrawalOperationIndex = operations.findIndex(op => op.renovationType === RENOVATION_SAF_TYPES.RETIRO.ID)

            operations.forEach((element, i) => {
                if (i !== withdrawalOperationIndex)
                    acumAmount += Number(unFormattedStringToNumber(element.amount) ?? 0)
            });

            const result = customRound(Number(selectedClientFundExp.netAmount) - acumAmount, 2)

            setValue(`operations.${withdrawalOperationIndex}.amount`, result > 0 ? formatDecimalNumber(String(result), 2) : "")
        }

    }

    const usedRenovationTypes = !!watchedOperations
        ? [...new Set(watchedOperations
            .map(op => op.renovationType)
            .filter(renovationType => renovationType === RENOVATION_SAF_TYPES.RETIRO.ID)
        )]
        : []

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
            setValue(`operations.${index}.renovationType`, invOp.assetType);
            setOperationCardData(index, {
                opeInfoRenovationSaf: buildOpeInfo(invOp),
                optionSelected: null,
                bankAccount: null,
                isWithdrawalOperation: false,
                initialAmount: invOp.investedAmount,
            });
        };

        const applyIncrementoCard = (index: number, invOp: IInvestment) => {
            setValue(`operations.${index}.amount`, formatDecimalNumber(String(invOp.incrementAmount), 2));
            setValue(`operations.${index}.invFund`, String(invOp.fundCode));
            setValue(`operations.${index}.increaseAmount`, formatDecimalNumber(String(invOp.incrementAmount), 2));
            setOperationCardData(index, {
                opeInfoRenovationSaf: buildOpeInfo(invOp),
                optionSelected: null,
                bankAccount: null,
                isWithdrawalOperation: false,
                initialAmount: invOp.investedAmount,
            });
            invOp.deposits.forEach(d => pushDeposit(d.id));
        };

        const applyBursatilCard = (index: number, invOp: IInvestment) => {
            // bankAccount no puede recuperarse sin llamada al API; el usuario deberá reseleccionar
            let finalAmount = invOp.investedAmount + Number(invOp.refundAmount);

            setValue(`operations.${index}.amount`, formatDecimalNumber(String(finalAmount), 2));
            setValue(`operations.${index}.renovationType`, invOp.assetType);
            setValue(`operations.${index}.operationOption`, String(listOptionsByProcess.find(o => o.optionCatalogId === 26).id));
            setValue(`operations.${index}.operationAccount`, invOp.institutionalAccountId);
            setOperationCardData(index, {
                opeInfoRenovationSaf: null,
                optionSelected: null,
                bankAccount: null,
                isWithdrawalOperation: false,
                initialAmount: invOp.investedAmount,
            });
        };

        const applyWithdrawalCard = (index: number, withdrawal: IWithdrawal, renovationType: string) => {
            setValue(`operations.${index}.renovationType`, renovationType);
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
                opeInfoRenovationSaf: null,
                optionSelected: null,
                bankAccount: null,
                isWithdrawalOperation: true,
                initialAmount: withdrawal.withdrawalAmount,
            });
        };

        /* Para formas con cards nro de cards fijos */
        allConfigs.forEach((config, index) => {
            if (index === 0) {
                const invOperation = investments[investmentPtr++];
                //console.log("invOperation", invOperation)

                if (config.componentRules.showRenovationSafType) {
                    if (invOperation.assetType === RENOVATION_SAF_TYPES.EXTRABURSATIL.ID) {
                        applyExtrabursatilCard(index, invOperation);
                    } else if (invOperation.assetType === RENOVATION_SAF_TYPES.BURSATIL.ID) {
                        applyBursatilCard(index, invOperation);
                    }
                } else {
                    applyIncrementoCard(index, invOperation);
                }
            } else {
                if (config.componentRules.isWithdrawalOperation) {
                    const withdrawal = withdrawals[isWithdrawalPtr++];
                    if (!withdrawal) return;
                    applyWithdrawalCard(index, withdrawal, "");
                } else if (investments.length - 1 >= investmentPtr) {
                    const invOperation = investments[investmentPtr++];
                    if (invOperation.assetType === RENOVATION_SAF_TYPES.EXTRABURSATIL.ID) {
                        applyExtrabursatilCard(index, invOperation);
                    } else if (invOperation.assetType === RENOVATION_SAF_TYPES.BURSATIL.ID) {
                        applyBursatilCard(index, invOperation);
                    }
                } else {
                    const withdrawal = withdrawals[isWithdrawalPtr++];
                    if (!withdrawal) return;
                    applyWithdrawalCard(index, withdrawal, RENOVATION_SAF_TYPES.RETIRO.ID);
                }
            }
        });

        const appendExtraCard = () => {
            const lastConfig = componentsConfig[componentsConfig.length - 1];
            const extraConfig = {
                ...lastConfig,
                componentRules: { ...lastConfig.componentRules }
            };
            extraConfig.componentRules["title1"] = `IMPORTE 3 - OTRO`;
            extraConfig.componentRules["showDeleteCardButton"] = true;
            allConfigs.push(extraConfig);
            append({ renovationType: "" });
        };

        /* **************** Aqui entraria solo si es un incremento ******************** */
        if (withdrawals.length - 1 >= isWithdrawalPtr) {
            appendExtraCard();

            const withdrawal = withdrawals[isWithdrawalPtr];
            if (withdrawal) {
                applyWithdrawalCard(2, withdrawal, RENOVATION_SAF_TYPES.RETIRO.ID);
            }

            setActiveConfigs(allConfigs);
        }

        if (investments.length - 1 >= investmentPtr) {
            appendExtraCard();

            const invOperation = investments[investmentPtr++];
            if (invOperation.assetType === RENOVATION_SAF_TYPES.EXTRABURSATIL.ID) {
                applyExtrabursatilCard(2, invOperation);
            } else if (invOperation.assetType === RENOVATION_SAF_TYPES.BURSATIL.ID) {
                applyBursatilCard(2, invOperation);
            }

            setActiveConfigs(allConfigs);
        }
    };

    /* ****************** useEffects ************************* */
    useEffect(() => {
        if (
            !(currentClientDecision.investments.length > 0 || currentClientDecision.withdrawals.length > 0)
            || !listOptionsByProcess?.length) return;
        loadDecisionDataV2();
    }, [currentClientDecision, listOptionsByProcess]);

    useEffect(() => {
        setOperationsFormValues(watchedOperations ?? [])
        calculateOperationAmount(null)
    }, [watchedOperations])


    const isValidForm = (data: ITotalValidationErrors[]): boolean => {
        //console.log("isValidForm", data)
        const hasInvalidAmount = data.some(element =>
            element.validations.some(v => v.isValidAmount === false)
        );

        return !hasInvalidAmount;
    }

    return {
        control, setValue, fields, append, remove, handleSubmit: handleSubmit(onSubmit), listOptionsByProcess, listAvailableFunds,
        handleAddOperation, handleDeleteOperation, canAddOperation, activeConfigs, calculateOperationAmount, getValues,
        usedRenovationTypes, handleBackPanel, isValidForm: isValidForm(validationErrors), isSummarizeAmount, isValid,
        errors, profile, handleWatchOperation
    }
}
