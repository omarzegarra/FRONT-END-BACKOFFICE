import { FormProvider, UseFormReturn } from "react-hook-form"
import { CustomSearchInput } from "@ui/Atoms/CustomSearchInput/CustomSearchInput"
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton"
import { DepositRenovationSchema } from "../../schema/client-fundexp.schema"
import { BoxDropzoneController } from "@ui/BoxDropzoneController/BoxDropzoneController"
import { formatNumberSigns } from "modules/public-funds/modules/simulator/utils/formatUtils"
import { CustomInput } from "modules/public-funds/modules/simulator/atoms/CustomInput"

interface IProps {
    formMethods: UseFormReturn<DepositRenovationSchema>
    onClose: () => void
    onSubmit: (data: DepositRenovationSchema) => void
    listAccountsByFund: any[]
    isFetchingListAccountsByFund: boolean
    listDepositFormTypes: any[]
    isFetchingDepositFormTypes: boolean
    currencyId: string,
    isValidOperationNumVoucher: boolean,
    isFetchingValidateOperationNumVoucher: boolean
}

export const RegisterFormDeposit = ({
    formMethods,
    onClose,
    onSubmit,
    listAccountsByFund,
    isFetchingListAccountsByFund,
    listDepositFormTypes,
    isFetchingDepositFormTypes,
    currencyId,
    isValidOperationNumVoucher,
    isFetchingValidateOperationNumVoucher
}: IProps) => {
    const { control, watch, handleSubmit, formState: { isValid }, reset } = formMethods

    const watchDocNumber = watch("depositNumber")

    return (
        <FormProvider {...formMethods}>
            <div className="space-y-5">
                <form onSubmit={(e) => { e.stopPropagation(); handleSubmit(onSubmit)(e); }}>
                    <hr className="border-gray-100" />
                    <p className="text-lg font-medium text-[#14205B] my-6">1. Datos del depósito</p>

                    <div className='grid grid-cols-2 gap-x-[10px] gap-y-4'>
                        <CustomSearchInput
                            control={control}
                            name="bankAccount"
                            label="Cuenta - Banco"
                            width="100%"
                            options={listAccountsByFund}
                            loading={isFetchingListAccountsByFund}
                        />
                        <CustomSearchInput
                            control={control}
                            name="depositMethod"
                            label="Forma de depósito"
                            width="100%"
                            options={listDepositFormTypes}
                            loading={isFetchingDepositFormTypes}
                        />

                        <CustomInput
                            width="100%"
                            name="amount"
                            control={control}
                            label="Importe"
                            onChange={formatNumberSigns}
                        />
                    </div>

                    <div>
                        <p className="text-lg font-medium text-[#14205B] my-6">2. Comprobante</p>

                        <CustomInput
                            control={control}
                            name="depositNumber"
                            label="N° de operación"
                            width="100%"
                            placeholder="Digite N° de operación"
                            hasValidation
                            errorMessage={
                                !!watchDocNumber && watchDocNumber.length > 0
                                 ? isFetchingValidateOperationNumVoucher 
                                    ? isValidOperationNumVoucher
                                        ? "El número de operación debe ser único."
                                        : ""  
                                    : ""
                                
                                 : ""} 
                                
                        />

                        <div className="mt-4">
                            <BoxDropzoneController
                                name="file"
                                accept="public-funds-visual"
                                maxFiles={1}
                            />
                            <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 w-full mt-4'>
                                <CustomButton
                                    type='button'
                                    variant='outline'
                                    className='w-full'
                                    sizes='md'
                                    onClick={() => {
                                        reset()
                                        onClose()
                                    }}>
                                    Cancelar
                                </CustomButton>
                                <CustomButton
                                    type='submit'
                                    className='w-full'
                                    disabled={!(isValid && !isValidOperationNumVoucher && !isFetchingValidateOperationNumVoucher)}
                                >
                                    Agregar
                                </CustomButton>
                            </div>
                        </div>
                    </div>
                </form>


            </div>
        </FormProvider>
    )
}
