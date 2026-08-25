'use client';

import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { useCxcST } from '../hooks/useCxcST';

export const CxcSTContainer = () => {
    const { control, handleSubmit, handleExport, isValid, watchDateFrom } = useCxcST();

    return (
        <section className='w-full mx-auto min-h-[calc(100vh-20rem)] bg-white mt-8 rounded-xl border-[#D1DDF1] border text-[#14205B] p-8 flex flex-col gap-6'>
            <h1 className='text-xl font-semibold'>Cuentas por Cobrar Sociedad Titulizadora</h1>

            <form
                className='grid grid-cols-2 gap-x-4 gap-y-4 lg:grid-cols-4 lg:gap-x-5 items-end'
                onSubmit={handleSubmit}>

                <CustomDatePicker
                    control={control}
                    label='Desde'
                    name='dateFrom'
                    labelClassName='text-sm'
                    floatingLabelText={false}
                    width='100%'
                />

                <CustomDatePicker
                    control={control}
                    label='Hasta'
                    name='dateTo'
                    labelClassName='text-sm'
                    floatingLabelText={false}
                    width='100%'
                    minDate={watchDateFrom}
                    disabled={!watchDateFrom}
                />

                <CustomButton
                    type='submit'
                    disabled={!isValid}>
                    Enviar
                </CustomButton>

                <CustomButton
                    type='button'
                    variant='outline'
                    disabled={!isValid}
                    onClick={handleExport}>
                    Exportar
                </CustomButton>
            </form>
        </section>
    );
};
