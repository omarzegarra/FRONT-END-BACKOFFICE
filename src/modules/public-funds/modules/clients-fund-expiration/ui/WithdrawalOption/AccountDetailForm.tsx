import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput";
import { CURRENCY_FUNDS } from "modules/public-funds/const";
import { Control } from "react-hook-form";
import { SupportedDecisionSchema } from "modules/public-funds/modules/clients-fund-expiration/schema/client-fundexp.schema";
import { IClientAccountInfoResponse } from "../../interfaces/client-fundexp.interface";
import { Skeleton } from "@mui/material";


interface AccountDetailFormProps {
    control: Control<SupportedDecisionSchema>;
    index: number;
    isFetching: boolean;
    accountTypeOptions: any;
    isFetchingAccountTypeOptions: boolean;
    documentTypeOptions: any;
    isFetchingDocumentTypeOptions: boolean;
    accountDetail: IClientAccountInfoResponse;
    isFirstRender: boolean
    viewMode?: boolean
}

export const AccountDetailForm = ({
    control,
    index,
    isFetching,
    accountTypeOptions,
    isFetchingAccountTypeOptions,
    documentTypeOptions,
    isFetchingDocumentTypeOptions,
    accountDetail,
    isFirstRender,
    viewMode = false
}: AccountDetailFormProps) => {

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-[15px] gap-x-5 mt-2">
            {isFetching
                ? <Skeleton variant="rectangular" width="100%" height={200} className="sm:col-span-2" />
                : (!!accountDetail || isFirstRender) && 
                <>
                    <CustomInput
                        width="100%"
                        name={`operations.${index}.cci` as any}
                        control={control}
                        label="Nº CCI Bancario"
                        disabled={isFirstRender || !!accountDetail?.cci || viewMode}
                        isLoading={isFetching}
                        backgroundColor={isFirstRender || !!accountDetail?.cci || viewMode ? "#F3F4F6" : "#FFFFFF"}
                    />

                    <CustomInput
                        width="100%"
                        name={`operations.${index}.holderName` as any}
                        control={control}
                        label="Nombre del titular"
                        disabled={isFirstRender || !!accountDetail?.holderName || viewMode}
                        isLoading={isFetching}
                        backgroundColor={isFirstRender || !!accountDetail?.holderName || viewMode ? "#F3F4F6" : "#FFFFFF"}
                    />

                    <CustomInput
                        width="100%"
                        name={`operations.${index}.bankName` as any}
                        control={control}
                        label="Entidad Financiera"
                        disabled={isFirstRender || !!accountDetail?.bankName || viewMode}
                        isLoading={isFetching}
                        backgroundColor={isFirstRender || !!accountDetail?.bankName || viewMode ? "#F3F4F6" : "#FFFFFF"}
                    />

                    <CustomInput
                        width="100%"
                        name={`operations.${index}.accountNumber` as any}
                        control={control}
                        label="Número de Cuenta Bancaria"
                        disabled={isFirstRender || !!accountDetail?.accountNumber || viewMode}
                        isLoading={isFetching}
                        backgroundColor={isFirstRender || !!accountDetail?.accountNumber || viewMode ? "#F3F4F6" : "#FFFFFF"}
                    />

                    <CustomSearchInput
                        width="100%"
                        name={`operations.${index}.currencyId` as any}
                        control={control}
                        options={CURRENCY_FUNDS}
                        label="Moneda"
                        disabled={isFirstRender || !!accountDetail?.currencyId || viewMode}
                        classNameContainer={isFirstRender || !!accountDetail?.currencyId || viewMode ? "[&_.MuiInputBase-root]:bg-[#F3F4F6]" : "[&_.MuiInputBase-root]:bg-[#FFFFFF]"}
                        loading={isFetching}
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
                        name={`operations.${index}.documentType` as any}
                        control={control}
                        label="Tipo de documento"
                        options={documentTypeOptions}
                        disabled={isFirstRender || !!accountDetail?.documentType || viewMode}
                        classNameContainer={isFirstRender || !!accountDetail?.documentType || viewMode ? "[&_.MuiInputBase-root]:bg-[#F3F4F6]" : "[&_.MuiInputBase-root]:bg-[#FFFFFF]"}
                        loading={isFetchingDocumentTypeOptions}
                    />

                    <CustomInput
                        width="100%"
                        name={`operations.${index}.documentNumber` as any}
                        control={control}
                        label="Número de documento"
                        disabled={isFirstRender || !!accountDetail?.documentNumber || viewMode}
                        backgroundColor={isFirstRender || !!accountDetail?.documentNumber || viewMode ? "#F3F4F6" : "#FFFFFF"}
                        isLoading={isFetching}
                    />

                </>
            }

        </div>
    );
};
