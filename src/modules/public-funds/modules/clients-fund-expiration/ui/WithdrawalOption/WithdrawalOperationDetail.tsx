import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput"
import { OPTIONS_FUNDEXP } from "modules/public-funds/modules/clients-fund-expiration/const"
import { formatToSelectOptionsProcess } from "modules/public-funds/modules/clients-fund-expiration/adapter/client-fundexp.adapter"
import { useWithdrawalOperation } from "./useWithdrawalOperation"
import { AccountDetailForm } from "./AccountDetailForm"
import { AccountValidationDetailForm } from "./AccountValidationDetailForm"
import { Control, FieldErrors, UseFormSetValue } from "react-hook-form"
import { SupportedDecisionSchema } from "../../schema/client-fundexp.schema"


interface IProps {
    control: Control<SupportedDecisionSchema>
    setValue: UseFormSetValue<SupportedDecisionSchema>
    index: number,
    errors: FieldErrors<SupportedDecisionSchema>
    viewMode?: boolean
}

export const WithDrawalOperationDetail = ({ control, setValue, index, errors, viewMode = false }: IProps) => {

    const {
        listOptionsByProcess,
        isFetchingOptionsByProcess,
        accountDetail,
        isFetchingAccountDetail,
        optionSelected,
        handleOnOptionSelected,
        listAccountTypes,
        isFetchingAccountTypes,
        listDocumentTypes,
        isFetchingDocumentTypes,
        handleValidateAccount,
        isFirstRender
     } = useWithdrawalOperation(control, setValue, index)

    return (
        <>
            <CustomSearchInput
                control={control}
                name={`operations.${index}.operationOption`}
                label='Cuenta Abono Cliente'
                width='100%'
                options={formatToSelectOptionsProcess(listOptionsByProcess)}
                loading={isFetchingOptionsByProcess}
                classNameContainer={viewMode ? "[&_.MuiInputBase-root]:bg-[#F3F4F6]" : "[&_.MuiInputBase-root]:bg-white"}
                disabled={viewMode}
                onOptionSelect={handleOnOptionSelected}
            />

            {optionSelected?.optionCatalogId === OPTIONS_FUNDEXP.ACCOUNT_SAF
                ? <AccountDetailForm
                    control={control} index={index}
                    isFetching={isFetchingAccountDetail}
                    accountDetail={accountDetail}
                    accountTypeOptions={listAccountTypes}
                    isFetchingAccountTypeOptions={isFetchingAccountTypes}
                    documentTypeOptions={listDocumentTypes}
                    isFetchingDocumentTypeOptions={isFetchingDocumentTypes}
                    isFirstRender={isFirstRender}
                    viewMode={viewMode}
                    />
                : optionSelected?.optionCatalogId === OPTIONS_FUNDEXP.INTERM_SAB
                    ? <AccountDetailForm
                        control={control} index={index}
                        isFetching={isFetchingAccountDetail}
                        accountDetail={accountDetail}
                        accountTypeOptions={listAccountTypes}
                        isFetchingAccountTypeOptions={isFetchingAccountTypes}
                        documentTypeOptions={listDocumentTypes}
                        isFetchingDocumentTypeOptions={isFetchingDocumentTypes}
                        isFirstRender={isFirstRender}
                        viewMode={viewMode}
                        />
                    : optionSelected?.optionCatalogId === OPTIONS_FUNDEXP.OTHER_ACCOUNT_OWN || optionSelected?.optionCatalogId === OPTIONS_FUNDEXP.OTH_ACCOUNT_THIRDPARTY
                        ? <AccountValidationDetailForm
                            control={control}
                            index={index}
                            isFetching={null}
                            handleValidateAccount={handleValidateAccount}
                            accountTypeOptions={listAccountTypes}
                            isFetchingAccountTypeOptions={isFetchingAccountTypes}
                            documentTypeOptions={listDocumentTypes}
                            isFetchingDocumentTypeOptions={isFetchingDocumentTypes}
                            accountDetail={accountDetail}
                            isFirstRender={isFirstRender}
                            setValue={setValue}
                            errors={errors}
                            viewMode={viewMode}
                            />
                        : <></>
            }

        </>
    )
}
