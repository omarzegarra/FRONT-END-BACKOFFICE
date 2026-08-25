"use client"

import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton"
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms"
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput"
import { useAddDepositForm } from "./useAddDepositForm"
import { IGetDataSubscriptionResponse } from "../../../interfaces/depositos-solicitud.interface"
import { IPlacementType } from "modules/public-funds/interfaces/public-funds.interface"
import { BoxDropzoneController } from "@ui/BoxDropzoneController/BoxDropzoneController"
import { FormProvider } from "react-hook-form"

interface Props {
    onClose: () => void;
    dataSubscription: IGetDataSubscriptionResponse;
    placementType: IPlacementType;
}

export const AddDepositForm = ({ onClose, dataSubscription, placementType }: Props) => {
    const {
        canSubmit,
        control,
        errors,
        handleSubmit,
        accountBankOptions,
        isFetchinAccountBankOptions,
        depositFormOptions,
        isFetchingDepositFormOptions,
        bankOption,
        addDepositForm
    } = useAddDepositForm({ dataSubscription, placementType, onClose });

    return (
        <FormProvider {...addDepositForm}>
            <form
                onSubmit={handleSubmit}
                className='py-4'>
                <div className='grid grid-cols-2 gap-x-[10px] gap-y-4'>
                    <CustomSelectForms
                        name="bankCode"
                        control={control}
                        label='Cuenta - Banco'
                        variant="secondary"
                        options={accountBankOptions}
                        isLoading={isFetchinAccountBankOptions}
                        width='100%'
                    />
                    <CustomSelectForms
                        name="depositType"
                        variant="secondary"
                        control={control}
                        label='Forma de depósito'
                        options={depositFormOptions}
                        isLoading={isFetchingDepositFormOptions}
                        disabled={!bankOption}
                        width='100%'
                    />
                    <CustomInput
                        control={control}
                        backgroundColor="#F3F3FA"
                        name="amount"
                        variant="secondary"
                        label="Importe"
                        hasValidation
                        errorMessage={errors.amount?.message}
                        width='100%'
                    />
                    <CustomInput
                        name="currency"
                        variant="secondary"
                        control={control}
                        label='Moneda'
                        width='100%'
                        disabled
                    />
                    <CustomInput
                        control={control}
                        backgroundColor="#F3F3FA"
                        name="operationNumber"
                        variant="secondary"
                        label="Nro de Operación"
                        hasValidation
                        errorMessage={errors.operationNumber?.message}
                        width='100%'
                    />
                </div>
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
                        onClick={onClose}>
                        Cancelar
                    </CustomButton>
                    <CustomButton
                        type='submit'
                        className='w-full'
                        disabled={!canSubmit}>
                        Agregar
                    </CustomButton>
                </div>
            </form>
        </FormProvider>

    )
}
