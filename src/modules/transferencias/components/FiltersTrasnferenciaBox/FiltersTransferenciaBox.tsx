'use client';

import {
    SearchIcon,
    SendSquareIcon,
} from '../../../global/icons';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CircularProgress, Skeleton } from '@mui/material';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { useFilterTransferenciaBox } from './useFilterTransferenciaBox';
import { useRowSelect } from '@global/providers/RowSelectProvider';

interface Props {
    isPending: boolean;
    dataLength?: number;
}

export const FiltersTransferenciaBox = ({ isPending, dataLength }: Props) => {
    const { selectRow } = useRowSelect();

    const {
        control,
        handleSubmit,
        onSubmit,
        dataCustomers,
        setSeachCustomer,
        isFetchingCustomers,
        setSearchRequired,
        dateStart,
    } = useFilterTransferenciaBox();

    return (
        <>
            <div className='bg-white rounded-[10px] w-full'>
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className='px-[15px] py-4 lg:px-[26px]'>
                    <div className='grid grid-cols-2 gap-x-[10px] gap-y-4 lg:gap-x-5 lg:gap-y-5 lg:grid-cols-4'>
                        <CustomSearchInput
                            name='codigoCliente'
                            label='Cliente:'
                            options={dataCustomers}
                            control={control}
                            width='100%'
                            onSearch={setSeachCustomer}
                            loading={isFetchingCustomers}
                            placeholder='Digite el cliente'
                        />
                        <CustomDatePicker
                            name='dateStart'
                            label='Desde:'
                            control={control}
                            width='100%'
                        />
                        <CustomDatePicker
                            name='dateEnd'
                            label='Hasta:'
                            control={control}
                            width='100%'
                        />
                        <CustomInput
                            name='idTransaccion'
                            label='N° Transacción'
                            control={control}
                            width='100%'
                            placeholder='Digite el número'
                            type='number'
                        />
                    </div>
                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 mt-5 gap-x-[10px] gap-y-4 xl:gap-x-5 xl:flex xl:justify-end xl:flex-wrap'>
                        <CustomButton
                            variant='primary'
                            sizes='sm'
                            type='submit'
                            disabled={isPending}>
                            {isPending ? (
                                <CircularProgress
                                    sx={{ color: '#454748' }}
                                    size='30px'
                                />
                            ) : (
                                <>
                                    <SearchIcon
                                        sx={{
                                            fontSize: '17px',
                                            color: 'white',
                                        }}
                                    />
                                    Buscar
                                </>
                            )}
                        </CustomButton>

                        <CustomButton
                            variant='outline-icon'
                            sizes='sm'
                            type='button'
                        // disabled={
                        //     isPending || isPendingExcel || rowDataSelect.length === 0
                        // }
                        // onClick={() => onExportExcel()}
                        >
                            <SendSquareIcon
                                sx={{
                                    fontSize: '17px',
                                    color: 'blue.200',
                                }}
                            />
                            Exportar excel
                        </CustomButton>

                        <CustomButton
                            variant='outline-icon'
                            sizes='sm'
                            type='button'
                        // disabled={
                        //     isPending || isPendingExcel || rowDataSelect.length === 0
                        // }
                        // onClick={() => onExportExcel()}
                        >
                            <SendSquareIcon
                                sx={{
                                    fontSize: '17px',
                                    color: 'blue.200',
                                }}
                            />
                            Histórico
                        </CustomButton>
                    </div>
                </form>
            </div>
        </>
    );
};
