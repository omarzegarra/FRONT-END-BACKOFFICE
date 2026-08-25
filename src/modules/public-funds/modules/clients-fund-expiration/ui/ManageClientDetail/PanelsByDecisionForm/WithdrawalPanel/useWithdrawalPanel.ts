import { useEffect, useState } from "react"
import { useForm, useFieldArray } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import { withdrawalFormSchema, WithdrwalFormSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema"
import { useClientFundExpContext } from "modules/public-funds/modules/clients-fund-expiration/provider/ClientFundExpProvider"
import { useSaveClientDecision } from "modules/public-funds/modules/clients-fund-expiration/hooks/useSaveClientDecision"
import { IDetailComponentConfig, IWithdrawal } from "modules/public-funds/modules/clients-fund-expiration/interfaces/client-fundexp.interface"
import { OPTIONS_FUNDEXP, PROFILES_FUNDEXPIRATION, STATES_MANAGE_FUNDEXPIRATION } from "modules/public-funds/modules/clients-fund-expiration/const"
import { useDecisionManagementStore } from "modules/public-funds/modules/clients-fund-expiration/store/useDecisionManagementStore"
import { useAuthStore } from "@global/store/auth/useAuthStore"
import { useWithdrawalStore } from "modules/public-funds/modules/clients-fund-expiration/store/useWithdrawalStore"
import { formatDecimalNumber, unFormattedStringToNumber } from "modules/public-funds/utils/formatUtils"
import { useUpdateExpirationManageState } from "modules/public-funds/modules/clients-fund-expiration/hooks/useUpdateExpirationManageState"
import { useGetOptionsByProcess } from "modules/public-funds/modules/clients-fund-expiration/hooks/useGetOptionsByProcess"
import { toast } from "react-toastify"

export const useWithdrawalPanel = (componentsConfig: IDetailComponentConfig[]) => {

    /* ****************** States Globales ********************** */
    const { selectedClientFundExp, setSelectedClientFundExp, currentClientDecision,
        setCurrentClientDecision, setValidationErrors, profile } = useClientFundExpContext()
    const selectedForm = useDecisionManagementStore(state => state.selectedForm)
    const user = useAuthStore(state => state.user)
    const { setOperationsFormValues } = useWithdrawalStore()
    const operationsFormValues = useWithdrawalStore(state => state.operationsFormValues)

    const { control, handleSubmit, setValue, reset, watch, getValues, formState: { errors, isValid } } = useForm<WithdrwalFormSchema>({
        resolver: yupResolver(withdrawalFormSchema),
        mode: "onChange",
        defaultValues: { operations: Array.from({ length: componentsConfig.length }, () => ({})) }
    })

    const { fields } = useFieldArray({
        control,
        name: "operations"
    })

    const watchedOperations = watch("operations")
    const [activeConfigs] = useState<IDetailComponentConfig[]>(componentsConfig)

    /* ****************** Declaracion de Querys ************************* */
    const { saveClientDecisionAsync } = useSaveClientDecision()
    const { updateExpirationManageStateAsync } = useUpdateExpirationManageState();
    const { listOptionsByProcess: listWithdrawalOptByProcess } = useGetOptionsByProcess(selectedClientFundExp.fundProcessId, "OPCION")

    /* ****************** Handlers ************************* */

    const handleBackPanel = async () => {
        setCurrentClientDecision(null)
        setSelectedClientFundExp(null)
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

    const onSubmit = (_formData: WithdrwalFormSchema) => {
        switch (profile) {
            case PROFILES_FUNDEXPIRATION.COMMERCIAL: onSubmitCommercial(_formData)
                break;
            case PROFILES_FUNDEXPIRATION.TREASURY: onSubmitTreasury()
                break;
        }
    }

    const onSubmitCommercial = (_formData: WithdrwalFormSchema) => {
        //console.log("totalAmount", totalAmount)

        const withdrawals: IWithdrawal[] = []

        operationsFormValues.forEach((op, index) => {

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
            withdrawals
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


    /* ****************** loadDecisionData ************************* */

    const loadDecisionDataV2 = () => {
        if (!currentClientDecision) return;

        const { withdrawals } = currentClientDecision;
        const allConfigs = [...componentsConfig];
        let isWithdrawalPtr = 0;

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
        };

        allConfigs.forEach((config, index) => {
            const withdrawal = withdrawals[isWithdrawalPtr++];
            if (!withdrawal) return;
            applyWithdrawalCard(index, withdrawal);

        });

    };

    /* ****************** useEffects ************************* */
    useEffect(() => {
        if (currentClientDecision.withdrawals.length <= 0) return;
        loadDecisionDataV2();
    }, [currentClientDecision]);

    useEffect(() => {
        setOperationsFormValues(watchedOperations ?? [])
    }, [watchedOperations])

    return {
        control,
        setValue,
        fields,
        handleSubmit: handleSubmit(onSubmit),
        activeConfigs,
        getValues,
        handleBackPanel,
        isValid,
        errors,
        profile,
        handleWatchOperation
    }
}
