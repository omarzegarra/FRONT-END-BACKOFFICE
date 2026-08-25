import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";
import { Control, FieldErrors, UseFormSetValue } from "react-hook-form";
import { SupportedDecisionSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CURRENCY_FUNDS } from "modules/public-funds/const";
import { IClientAccountInfoResponse } from "../../interfaces/client-fundexp.interface";
import { useEffect } from "react";

interface AccountDetailFormProps {
    control: Control<SupportedDecisionSchema>;
    index: number;
    isFetching: boolean;
    handleValidateAccount: () => void
    accountTypeOptions: any;
    isFetchingAccountTypeOptions: boolean;
    documentTypeOptions: any;
    isFetchingDocumentTypeOptions: boolean;
    accountDetail: IClientAccountInfoResponse;
    isFirstRender: boolean,
    setValue: UseFormSetValue<SupportedDecisionSchema>
    errors: FieldErrors<SupportedDecisionSchema>
    viewMode?: boolean
}

export const AccountValidationDetailForm = ({
    control,
    index,
    isFetching,
    handleValidateAccount,
    accountTypeOptions,
    isFetchingAccountTypeOptions,
    documentTypeOptions,
    isFetchingDocumentTypeOptions,
    accountDetail,
    isFirstRender,
    setValue,
    errors,
    viewMode = false
}: AccountDetailFormProps) => {

    useEffect(() => {
        if(!isFirstRender) setValue(`operations.${index}.cci`, '', { shouldValidate: true });
        }, [isFirstRender])

    const accountDetailMessage = !!accountDetail?.documentNumber
        ? " (Nombre: " + accountDetail?.holderName + ", Nro. Doc: " + accountDetail.documentNumber + ")"
        : " (Nombre: " + accountDetail?.holderName + ")";
          
    return (
        <div>
            <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4'>

                <div className="col-span-3" >
                    <CustomInput
                        width="100%"
                        name={`operations.${index}.cci` as any}
                        control={control}
                        label="Nº CCI Bancario"
                        disabled={isFirstRender || !!accountDetail?.holderName || viewMode}
                        backgroundColor={isFirstRender || !!accountDetail?.holderName || viewMode ? "#F3F4F6" : "#FFFFFF"}
                        hasValidation
                        errorMessage={
                            !!errors?.operations?.[index]?.cci
                                ? errors?.operations?.[index]?.cci?.message
                                : !!accountDetail?.holderValidation
                                    ? accountDetail.holderValidation.success
                                        ? accountDetail.holderValidation.message
                                        : accountDetail.holderValidation.message + accountDetailMessage
                                    : "" 
                            }
                    />
                </div>

                <CustomButton
                    variant="primary"
                    sizes="sm"
                    type="button"
                    onClick={handleValidateAccount}
                    disabled={!!errors?.operations?.[index]?.cci}
                >
                    Validar
                </CustomButton>

            </div>

            {(isFirstRender ||
                (!!accountDetail && (!accountDetail.holderValidation || accountDetail.holderValidation.success))
            ) &&
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-[15px] gap-x-5 mt-4 ">

                    <CustomInput
                        width="100%"
                        name={`operations.${index}.holderName`}
                        control={control}
                        label="Nombre del titular"
                        disabled={isFirstRender || !!accountDetail?.holderName || viewMode}
                        backgroundColor={isFirstRender || !!accountDetail?.holderName || viewMode ? "#F3F4F6" : "#FFFFFF"}
                    />

                    <CustomInput
                        width="100%"
                        name={`operations.${index}.bankName`}
                        control={control}
                        label="Entidad Financiera"
                        disabled={isFirstRender || !!accountDetail?.bankName || viewMode}
                        backgroundColor={isFirstRender || !!accountDetail?.bankName || viewMode ? "#F3F4F6" : "#FFFFFF"}
                    />

                    <CustomInput
                        width="100%"
                        name={`operations.${index}.accountNumber`}
                        control={control}
                        label="Número de Cuenta Bancaria"
                        disabled={isFirstRender || !!accountDetail?.accountNumber || viewMode}
                        backgroundColor={isFirstRender || !!accountDetail?.accountNumber || viewMode ? "#F3F4F6" : "#FFFFFF"}
                    />

                    <CustomSearchInput
                        width="100%"
                        name={`operations.${index}.currencyId`}
                        control={control}
                        options={CURRENCY_FUNDS}
                        label="Moneda"
                        disabled={isFirstRender || !!accountDetail?.currencyId || viewMode}
                        classNameContainer={isFirstRender || !!accountDetail?.currencyId || viewMode ? "[&_.MuiInputBase-root]:bg-[#F3F4F6]" : "[&_.MuiInputBase-root]:bg-[#FFFFFF]"}
                    />

                    <CustomSearchInput
                        width="100%"
                        name={`operations.${index}.accountTypeId` as any}
                        control={control}
                        label="Tipo de cuenta"
                        options={accountTypeOptions}
                        disabled={isFirstRender || !!accountDetail?.accountTypeId || viewMode}
                        classNameContainer={isFirstRender || !!accountDetail?.accountTypeId || viewMode ? "[&_.MuiInputBase-root]:bg-[#F3F4F6]" : "[&_.MuiInputBase-root]:bg-[#FFFFFF]"}
                        loading={isFetchingAccountTypeOptions}
                    />

                    <CustomSearchInput
                        width="100%"
                        name={`operations.${index}.documentType`}
                        control={control}
                        label="Tipo de documento"
                        options={documentTypeOptions}
                        disabled={isFirstRender || !!accountDetail?.documentType || viewMode}
                        classNameContainer={isFirstRender || !!accountDetail?.documentType || viewMode ? "[&_.MuiInputBase-root]:bg-[#F3F4F6]" : "[&_.MuiInputBase-root]:bg-[#FFFFFF]"}
                        loading={isFetchingDocumentTypeOptions}
                    />

                    <CustomInput
                        width="100%"
                        name={`operations.${index}.documentNumber`}
                        control={control}
                        label="Número de documento"
                        disabled={isFirstRender || !!accountDetail?.documentNumber || viewMode}
                        backgroundColor={isFirstRender || !!accountDetail?.documentNumber || viewMode ? "#F3F4F6" : "#FFFFFF"}
                    />

                </div>
            }




        </div>

    );
};
