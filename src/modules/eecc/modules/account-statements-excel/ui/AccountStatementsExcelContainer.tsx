'use client';

import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { useAccountExcelStatements } from '../hooks/useAccountStatementsExcel';
import { AccountStatementsExcelModal } from './AccountStatementsExcelModal/AccountStatementsExcelModal';

export const AccountStatementsExcelContainer = () => {
    const {
        control,
        handleSubmit,
        modalMethods,
        isValid,
        dataCustomers,
        isFetchingCustomers,
        setSearch,
    } = useAccountExcelStatements();

    return (
        <section className='w-full mx-auto min-h-[calc(100vh-20rem)] bg-white mt-8 rounded-xl border-[#D1DDF1] border text-[#14205B] p-8 flex flex-col gap-8'>
            <form
                className='flex flex-col gap-8 max-w-md mx-auto w-full'
                onSubmit={handleSubmit}>
                <AccountStatementsExcelModal
                    onClose={modalMethods.closeModal}
                    open={modalMethods.open}
                    onSubmit={handleSubmit}
                />

                <h1 className='text-xl font-medium text-center'>
                    Generación de Estados de Cuentas en formato excel.
                </h1>

                <CustomDatePicker
                    control={control}
                    label='Seleccione el año'
                    name='dateYear'
                    view='year'
                    labelClassName='text-sm'
                    floatingLabelText={false}
                />

                <CustomDatePicker
                    control={control}
                    label='Seleccione el mes'
                    labelClassName='text-sm'
                    name='dateMonth'
                    view='month'
                    floatingLabelText={false}
                />

                <div className='space-y-2'>
                    <span className='text-sm'>Ingrese código o nombre del cliente</span>
                    <CustomSearchInput
                        name='clientCode'
                        control={control}
                        options={dataCustomers}
                        loading={isFetchingCustomers}
                        onSearch={setSearch}
                        width='100%'
                        placeholder='Ingrese código o nombre del cliente'
                    />
                </div>

                <CustomButton
                    type='button'
                    onClick={modalMethods.openModal}
                    disabled={!isValid}>
                    Generar
                </CustomButton>
            </form>
        </section>
    );
};
