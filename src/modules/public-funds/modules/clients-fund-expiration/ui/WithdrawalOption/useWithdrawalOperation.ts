import { useEffect, useMemo, useRef, useState } from "react"
import { useClientFundExpContext } from "../../provider/ClientFundExpProvider"
import { IOptionsCommercialResponse } from "modules/public-funds/modules/adm-fund-expiration/interfaces/fund-expiration.interface"
import { Control, UseFormSetValue, useWatch } from "react-hook-form"
import { OPTIONS_FUNDEXP } from "../../const"
import { useGetOptionsByProcess } from "../../hooks/useGetOptionsByProcess"
import { useGetClientAccountSaf } from "../../hooks/useGetClientAccountSaf"
import { useGetBankAccountById } from "modules/public-funds/modules/adm-fund-expiration/hooks/useGetBankAccountById"
import { IClientAccountInfoResponse } from "../../interfaces/client-fundexp.interface"
import { adaptBankAccountToAccountInfo } from "../../adapter/client-fundexp.adapter"
import { SupportedDecisionSchema } from "../../schema/client-fundexp.schema"
import { useGetAllAccountTypes } from "modules/public-funds/modules/adm-fund-expiration/hooks/useGetAllAccountTypes"
import { useValidateAccountByCCI } from "../../hooks/useValidateAccountByCCI"
import { useGetDocumentTypes } from "../../hooks/useGetDocumentTypes"

export const useWithdrawalOperation = (
    control: Control<SupportedDecisionSchema>,
    setValue: UseFormSetValue<SupportedDecisionSchema>,
    index: number
) => {
    const { selectedClientFundExp, currentClientDecision } = useClientFundExpContext()
    const [optionSelected, setOptionSelected] = useState<IOptionsCommercialResponse>()
    //console.log("useWithdrawalOperation", currentClientDecision)

    const isManageProccesed = currentClientDecision.withdrawals.length > 0;

    const [queryAllowed, setQueryAllowed] = useState<boolean>(!isManageProccesed)
    const isFirstOptionChangeRef = useRef<boolean>(isManageProccesed)

    const watchOption = useWatch({ control, name: `operations.${index}.operationOption` })
    const watchCCI = useWatch({ control, name: `operations.${index}.cci` })

    const isAccountSaf = optionSelected?.optionCatalogId === OPTIONS_FUNDEXP.ACCOUNT_SAF
    const isIntermSab = optionSelected?.optionCatalogId === OPTIONS_FUNDEXP.INTERM_SAB

    /* **************************** Declaracion de Querys ********************************* */
    const { listOptionsByProcess, isFetchingOptionsByProcess } = useGetOptionsByProcess(selectedClientFundExp?.fundProcessId, "OPCION")
    const { clientAccountSaf, isFetchingClientAccountSaf } = useGetClientAccountSaf(
        selectedClientFundExp.clientCode,
        Number(selectedClientFundExp.currencyId),
        isAccountSaf && queryAllowed
    )
    const { bankAccount, isFetchingBankAccount } = useGetBankAccountById(optionSelected?.bankAccountId ?? 0, isIntermSab && queryAllowed, "withdrawal")
    const { listAccountTypes, isFetchingAccountTypes } = useGetAllAccountTypes();
    const { listDocumentTypes, isFetchingDocumentTypes } = useGetDocumentTypes();
    const { validateAccountByCCIAsync, accountValidate, resetAccountValidate } = useValidateAccountByCCI();

    /* **************************** Logica de casos ********************************* */
    const accountDetail: IClientAccountInfoResponse | undefined = useMemo(() =>
        isAccountSaf
            ? clientAccountSaf
            : isIntermSab && bankAccount
                ? adaptBankAccountToAccountInfo(bankAccount)
                : !!optionSelected && accountValidate
                    ? accountValidate
                    : undefined
        , [isAccountSaf, isIntermSab, optionSelected, clientAccountSaf, bankAccount, accountValidate])

    const isFetchingAccountDetail = isFetchingClientAccountSaf || isFetchingBankAccount

    useEffect(() => {
        console.log("render: accountDetail", accountDetail)
        if (accountDetail) {
            setValue(`operations.${index}.cci`, String(accountDetail.cci ?? ''), { shouldValidate: true });

            const shouldFillAccountFields = !accountDetail.holderValidation || accountDetail.holderValidation.success;

            if (shouldFillAccountFields) {
                setValue(`operations.${index}.holderName`, accountDetail.holderName ?? '', { shouldValidate: true });
                setValue(`operations.${index}.bankName`, accountDetail.bankName ?? '', { shouldValidate: true });
                setValue(`operations.${index}.accountNumber`, accountDetail.accountNumber ?? '', { shouldValidate: true });
                setValue(`operations.${index}.currencyId`, accountDetail.currencyId ?? '', { shouldValidate: true });
                //setValue(`operations.${index}.currencyName`, accountDetail.currencyName ?? '');
                setValue(`operations.${index}.accountTypeId`, String(accountDetail.accountTypeId) ?? '', { shouldValidate: true });
                //setValue(`operations.${index}.accountTypeName`, accountDetail.accountTypeName ?? '');
                setValue(`operations.${index}.documentType`, accountDetail.documentType ?? '', { shouldValidate: true });
                setValue(`operations.${index}.documentNumber`, accountDetail.documentNumber ?? '', { shouldValidate: true });
            }

        } else if (queryAllowed) {
            console.log("accountDetail vacio")
            setValue(`operations.${index}.cci`, '', { shouldValidate: true });
            setValue(`operations.${index}.holderName`, '', { shouldValidate: true });
            setValue(`operations.${index}.bankName`, '', { shouldValidate: true });
            setValue(`operations.${index}.accountNumber`, '', { shouldValidate: true });
            setValue(`operations.${index}.currencyId`, '', { shouldValidate: true });
            setValue(`operations.${index}.accountTypeId`, '', { shouldValidate: true });
            setValue(`operations.${index}.documentType`, '', { shouldValidate: true });
            setValue(`operations.${index}.documentNumber`, '', { shouldValidate: true });
        }
    }, [accountDetail]);

    useEffect(() => {
        if (!watchOption) return // opción vacía: formulario aún sin valor, ignorar
        console.log("render - opcion abono: ", watchOption)

        if (isFirstOptionChangeRef.current) {
            isFirstOptionChangeRef.current = false
            return // primer cambio provino de loadDecisionDataV2, no habilitar query
        }

        resetAccountValidate() // limpia la validación por CCI de una opción anterior
        console.log("opcion abono - queryAllowed", queryAllowed)
        setQueryAllowed(true) // cambio real del usuario → habilitar query
    }, [watchOption])

    useEffect(() => {
        if (!watchOption || !listOptionsByProcess) return;

        setOptionSelected(listOptionsByProcess.find(op => op.id === Number(watchOption)))
    }, [watchOption, listOptionsByProcess]);

    /* **************************** Metodos handlers ********************************* */

    const handleOnOptionSelected = (option) => {
        const data = option?.data as IOptionsCommercialResponse;
        setOptionSelected(data)
    }

    const handleValidateAccount = () => {
        validateAccountByCCIAsync({
            accountNumber: watchCCI,
            countryCode: "PE",
            codsaf: optionSelected.optionCatalogId === OPTIONS_FUNDEXP.OTHER_ACCOUNT_OWN
                ? selectedClientFundExp.clientCode
                : null
        })
    }

    return {
        optionSelected,
        control,
        listOptionsByProcess,
        isFetchingOptionsByProcess,
        selectedClientFundExp,
        accountDetail,
        isFetchingAccountDetail,
        handleOnOptionSelected,
        listAccountTypes,
        isFetchingAccountTypes,
        listDocumentTypes,
        isFetchingDocumentTypes,
        handleValidateAccount,
        accountValidate,
        isFirstRender: !queryAllowed && isManageProccesed
    }
}
