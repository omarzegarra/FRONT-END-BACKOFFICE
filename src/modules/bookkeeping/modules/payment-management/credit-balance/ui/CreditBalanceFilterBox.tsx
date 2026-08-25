'use client';

import { Control } from "react-hook-form";
import { CreditBalanceFiltersForm } from "../hooks/useCreditBalance";
import { CustomInput } from "@ui/Atoms/CustomInput/CustomInput";
import { CustomSelectForms } from "@ui/Atoms/CustomSelectForm/CustomSelectForms";
import { CustomButton } from "@ui/Atoms/CustomButton/CustomButton";

interface CreditBalanceFilterBoxProps {
        control: Control<CreditBalanceFiltersForm>;
        submitFilters: (event?: React.BaseSyntheticEvent) => void;
        handleClean: () => void;
}

const CURRENCY_OPTIONS = [
        { value: '1', label: 'Soles' },
        { value: '2', label: 'Dólares' },
];

export const CreditBalanceFilterBox = ({
        control,
        submitFilters,
        handleClean,
}: CreditBalanceFilterBoxProps) => {
        return (
                <form
                        onSubmit={submitFilters}
                        className='grid w-full grid-cols-1 gap-4 rounded-b-[18px] bg-white px-4 py-6 sm:grid-cols-2 xl:grid-cols-4 xl:items-end'
                >
                        <div className='xl:col-span-1'>
                                <CustomInput
                                        name='textoBusqueda'
                                        label='Buscar por cliente o RUC'
                                        control={control}
                                        width='100%'
                                        placeholder='Ej. ENERGIGAS o 20506...'
                                />
                        </div>
                        <CustomInput
                                name='codigoBanco'
                                label='Banco'
                                control={control}
                                width='100%'
                                type='number'
                                placeholder='Código'
                        />
                        <CustomInput
                                name='numeroOperacion'
                                label='Número operación'
                                control={control}
                                width='100%'
                                placeholder='Ej. 260416...'
                        />
                        <CustomSelectForms
                                name='codigoMoneda'
                                label='Moneda'
                                control={control}
                                width='100%'
                                options={CURRENCY_OPTIONS}
                                disabledDefaultValue={false}
                                // placeholder='Todas'
                        />
                        <div className='flex gap-3 sm:col-span-2 xl:col-span-1'>
                                <CustomButton type='submit' variant='primary' sizes='md' className='w-full !min-w-0'>
                                        Buscar
                                </CustomButton>
                                <CustomButton
                                        type='button'
                                        variant='outline'
                                        sizes='md'
                                        className='w-full !min-w-0'
                                        onClick={handleClean}
                                >
                                        Limpiar
                                </CustomButton>
                        </div>
                </form>
        );
};