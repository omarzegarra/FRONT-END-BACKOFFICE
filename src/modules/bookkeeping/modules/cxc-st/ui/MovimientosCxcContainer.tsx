'use client';

import { Skeleton, TableRow } from '@mui/material';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { useMovimientosCxc, MONEDAS } from '../hooks/useMovimientosCxc';

const COLUMNS = [
    { id: 1, label: 'Nro. Doc. Cliente', width: '160px' },
    { id: 2, label: 'Nombre Cliente',    width: '220px' },
    { id: 3, label: 'Nro. Factura',      width: '140px' },
    { id: 4, label: 'Descripción',       width: '300px' },
    { id: 5, label: 'Mnt. Factura',      width: '120px' },
    { id: 6, label: 'Saldo',             width: '120px' },
    { id: 7, label: 'Fecha',             width: '120px' },
];

const formatDate = (date: string) => {
    if (!date) return '-';
    const [y, m, d] = date.split('-');
    return `${d}/${m}/${y}`;
};

const getCurrencySymbol = (codMoneda: number) => {
    if (codMoneda === 2) return '$';
    return 'S/';
};

export const MovimientosCxcContainer = () => {
    const {
        control,
        handleSubmit,
        isValid,
        watchDateFrom,
        patrimonios,
        isFetchingPatrimonios,
        resultados,
    } = useMovimientosCxc();

    return (
        <section className='w-full mx-auto min-h-[calc(100vh-20rem)] bg-white mt-8 rounded-xl border-[#D1DDF1] border text-[#14205B] p-8 flex flex-col gap-6'>
            <h1 className='text-xl font-semibold'>Movimientos de Cuentas CXC ST</h1>

            <form
                className='grid grid-cols-2 gap-x-4 gap-y-4 lg:grid-cols-5 lg:gap-x-5 items-end'
                onSubmit={handleSubmit}>

                <CustomSearchInput
                    name='patrimonio'
                    label='Patrimonio'
                    control={control}
                    options={patrimonios}
                    loading={isFetchingPatrimonios}
                    placeholder='Buscar patrimonio...'
                    width='100%'
                />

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

                <CustomSelectForms
                    name='moneda'
                    label='Moneda'
                    control={control}
                    options={MONEDAS}
                    width='100%'
                />

                <CustomButton
                    type='submit'
                    disabled={!isValid}>
                    Buscar
                </CustomButton>
            </form>

            {resultados.length > 0 && (
                <div className='mt-2'>
                    <p className='text-sm text-[#14205B] mb-3 font-medium'>
                        {resultados.length} registro{resultados.length !== 1 ? 's' : ''} encontrado{resultados.length !== 1 ? 's' : ''}
                    </p>
                    <CustomTableContainer classNameTable='table-auto w-max min-w-full' data={resultados}>
                        <CustomTableHead>
                            <TableRow>
                                {COLUMNS.map((col) => (
                                    <CustomTableCell
                                        key={col.id}
                                        align='center'
                                        width={col.width}
                                        className='text-white !font-medium whitespace-nowrap'>
                                        {col.label}
                                    </CustomTableCell>
                                ))}
                            </TableRow>
                        </CustomTableHead>
                        <CustomTableBody>
                            {resultados.map((row, index) => (
                                <TableRow
                                    key={row.id ?? index}
                                    sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#F5F8FF' }}>
                                    <CustomTableCell align='center' width='160px'>
                                        {row.numDocClt}
                                    </CustomTableCell>
                                    <CustomTableCell width='220px'>
                                        {row.nomClt}
                                    </CustomTableCell>
                                    <CustomTableCell align='center' width='140px'>
                                        {row.numDoc}
                                    </CustomTableCell>
                                    <CustomTableCell width='300px'>
                                        {row.dsc?.trim()}
                                    </CustomTableCell>
                                    <CustomTableCell align='center' width='120px'>
                                        <span className='font-medium text-[#14205B] mr-1'>
                                            {getCurrencySymbol(row.tipMoneda?.cod ?? row.codMoneda)}
                                        </span>
                                        {row.strSldMov}
                                    </CustomTableCell>
                                    <CustomTableCell align='center' width='120px'>
                                        <span className='font-medium text-[#14205B] mr-1'>
                                            {getCurrencySymbol(row.tipMoneda?.cod ?? row.codMoneda)}
                                        </span>
                                        {row.strSldCta}
                                    </CustomTableCell>
                                    <CustomTableCell align='center' width='120px'>
                                        {formatDate(row.fchReg)}
                                    </CustomTableCell>
                                </TableRow>
                            ))}
                        </CustomTableBody>
                    </CustomTableContainer>
                </div>
            )}
        </section>
    );
};
