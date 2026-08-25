'use client';

import { TableRow, Typography } from '@mui/material';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomSearchSelectForms } from '@ui/Atoms/CustomSearchSelectForm/CustomSearchSelectForms';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { TableStatus } from '@ui/Atoms/Table/TableStatus';
import { LocalElementSelect } from '@ui/Atoms/LocalElementSelect/LocalElementSelect';
import { ArrowLeftTableIcon } from '@global/icons';
import { useClientPatrim } from '../hooks/useClientPatrim';

const ESTADO_OPTIONS = [
    { value: 'VIGENTE',         label: 'Vigente' },
    { value: 'EN_EJECUCION',    label: 'En ejecución' },
    { value: 'EN_LIQUIDACION',  label: 'En liquidación' },
    { value: 'LIQUIDADO',       label: 'Liquidado' },
];

const COLUMNS = [
    { id: 1, label: 'N° Documento',       width: '160px' },
    { id: 2, label: 'Cliente/Patrimonio', width: '340px' },
    { id: 3, label: 'Tipo',               width: '120px' },
    { id: 4, label: 'Estado',             width: '160px' },
    { id: 5, label: 'N° Patrimonios',     width: '140px' },
];

const ESTADO_STYLE: Record<string, { bg: string; color: string }> = {
    'Vigente':        { bg: '#E1F5E6', color: '#15803D' },
    'En ejecución':   { bg: '#FFF2D9', color: '#E39908' },
    'En liquidación': { bg: '#FFF2D9', color: '#E39908' },
    'Liquidado':      { bg: '#FCE7EB', color: '#DC2626' },
};

const EstadoBadge = ({ estado }: { estado: string }) => {
    const style = ESTADO_STYLE[estado] ?? { bg: '#F1F5F9', color: '#475569' };
    return (
        <span
            style={{ backgroundColor: style.bg, color: style.color }}
            className='inline-block px-4 py-2 rounded-xl text-sm font-medium'>
            {estado}
        </span>
    );
};

const SearchStatusIcon = () => (
    <div className='mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-skyblue-800'>
        <svg width='22' height='22' viewBox='0 0 24 24' fill='none' stroke='#1164E7' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'>
            <circle cx='11' cy='11' r='7' />
            <line x1='21' y1='21' x2='16.65' y2='16.65' />
        </svg>
    </div>
);

const ArrowsPagination = ({
    page,
    totalPages,
    onChange,
}: {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
}) => (
    <div className='flex items-center gap-x-3'>
        <button
            type='button'
            disabled={page <= 1}
            onClick={() => onChange(page - 1)}
            className='bg-[#F1F7FF] text-blue-300 rounded-lg px-2 py-1 cursor-pointer flex items-center justify-center hover:bg-blue-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#F1F7FF] disabled:hover:text-blue-300 w-6 h-6 lg:w-[44px] lg:h-[32px]'>
            <ArrowLeftTableIcon sx={{ fontSize: '10px' }} />
        </button>
        <button
            type='button'
            disabled={page >= totalPages}
            onClick={() => onChange(page + 1)}
            className='bg-[#F1F7FF] text-blue-300 rounded-lg px-2 py-1 cursor-pointer flex items-center justify-center hover:bg-blue-300 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-[#F1F7FF] disabled:hover:text-blue-300 w-6 h-6 lg:w-[44px] lg:h-[32px]'>
            <ArrowLeftTableIcon sx={{ fontSize: '10px', transform: 'rotate(180deg)' }} />
        </button>
    </div>
);

export const ClientPatrimContainer = () => {
    const {
        control,
        handleSubmit,
        handleLimpiar,
        resultados,
        resultadosPagina,
        page,
        size,
        totalPages,
        handleChangePage,
        handleChangeSize,
        cargando,
        hasSearched,
        clientePatrimonioOptions,
        cargandoClientePatrimonioOptions,
    } = useClientPatrim();

    return (
        <section className='w-full mx-auto min-h-[calc(100vh-20rem)] bg-white mt-8 rounded-xl border-[#D1DDF1] border text-[#14205B] p-8 flex flex-col gap-6'>
            <form
                className='grid grid-cols-2 gap-x-4 gap-y-4 lg:grid-cols-5 lg:gap-x-5 items-end'
                onSubmit={handleSubmit}>

                <div>
                    <Typography component='label' variant='secondaryLabel'>
                        Cliente/Patrimonio
                    </Typography>
                    <CustomSearchSelectForms
                        name='clientePatrimonio'
                        control={control}
                        options={clientePatrimonioOptions}
                        isLoading={cargandoClientePatrimonioOptions}
                        placeholder='Seleccione'
                        width='100%'
                    />
                </div>

                <CustomInput
                    name='ruc'
                    label='N° Documento'
                    control={control}
                    placeholder='N° Documento'
                    width='100%'
                    variant='secondary'
                />

                <CustomSelectForms
                    name='estado'
                    label='Estado'
                    control={control}
                    options={ESTADO_OPTIONS}
                    width='100%'
                    variant='secondary'
                    placeholder='Seleccione'
                />

                <CustomButton
                    type='button'
                    variant='outline'
                    onClick={handleLimpiar}>
                    Limpiar
                </CustomButton>

                <CustomButton
                    type='submit'
                    disabled={cargando}>
                    {cargando ? 'Buscando...' : 'Buscar'}
                </CustomButton>
            </form>

            {!hasSearched && (
                <TableStatus
                    icon={<SearchStatusIcon />}
                    title='Empieza tu búsqueda'
                    description='Usa el filtro de Patrimonio y presiona buscar para comenzar tu búsqueda.'
                />
            )}

            {hasSearched && resultados.length === 0 && !cargando && (
                <TableStatus
                    title='Sin resultados'
                    description='No se encontraron registros con los filtros seleccionados.'
                />
            )}

            {hasSearched && resultados.length > 0 && (
                <div className='mt-2'>
                    <p className='text-sm text-[#14205B] mb-3 font-medium'>
                        {resultados.length} cliente{resultados.length !== 1 ? 's' : ''} encontrado{resultados.length !== 1 ? 's' : ''}
                    </p>
                    <CustomTableContainer classNameTable='table-auto w-max min-w-full' data={resultadosPagina}>
                        <CustomTableHead>
                            <TableRow>
                                {COLUMNS.map(col => (
                                    <CustomTableCell
                                        key={col.id}
                                        width={col.width}
                                        align={col.id === 5 ? 'center' : 'left'}
                                        className='text-white !font-medium whitespace-nowrap'>
                                        {col.label}
                                    </CustomTableCell>
                                ))}
                            </TableRow>
                        </CustomTableHead>
                        <CustomTableBody>
                            {resultadosPagina.map((cliente, idx) => {
                                return (
                                    <>
                                        {/* Fila cliente */}
                                        <TableRow key={`cli-${idx}`} sx={{ backgroundColor: '#FFFFFF' }}>
                                            <CustomTableCell width='160px' sx={{ fontWeight: 700, color: '#14205B' }}>
                                                {cliente.ruc}
                                            </CustomTableCell>
                                            <CustomTableCell width='340px' sx={{ fontWeight: 700, color: '#14205B' }}>
                                                {cliente.nombreCliente}
                                            </CustomTableCell>
                                            <CustomTableCell width='120px'>
                                                {cliente.tipo}
                                            </CustomTableCell>
                                            <CustomTableCell width='160px' />
                                            <CustomTableCell width='140px' align='center' sx={{ fontWeight: 600 }}>
                                                {cliente.numeroPatrimonios}
                                            </CustomTableCell>
                                        </TableRow>

                                        {/* Filas patrimonios */}
                                        {cliente.patrimonios.map((pat, pidx) => (
                                            <TableRow
                                                key={`pat-${idx}-${pidx}`}
                                                sx={{ backgroundColor: '#FFFFFF' }}>
                                                <CustomTableCell width='160px' />
                                                <CustomTableCell width='340px'>
                                                    {pat.nombrePatrimonio}
                                                </CustomTableCell>
                                                <CustomTableCell width='120px'>
                                                    {pat.tipo}
                                                </CustomTableCell>
                                                <CustomTableCell width='160px'>
                                                    <EstadoBadge estado={pat.estado} />
                                                </CustomTableCell>
                                                <CustomTableCell width='140px' />
                                            </TableRow>
                                        ))}
                                    </>
                                );
                            })}
                        </CustomTableBody>
                    </CustomTableContainer>

                    <div className='mt-4 flex items-center justify-between'>
                        <LocalElementSelect
                            size={size}
                            totalElement={resultados.length}
                            onChangeSelect={handleChangeSize}
                        />
                        <ArrowsPagination
                            page={page}
                            totalPages={totalPages}
                            onChange={handleChangePage}
                        />
                    </div>
                </div>
            )}
        </section>
    );
};
