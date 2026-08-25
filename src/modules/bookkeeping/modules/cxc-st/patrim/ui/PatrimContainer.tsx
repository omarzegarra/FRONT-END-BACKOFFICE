'use client';

import { useState } from 'react';
import { IconButton, TableRow, Typography } from '@mui/material';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomInput } from '@ui/Atoms/CustomInput/CustomInput';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomSearchSelectForms } from '@ui/Atoms/CustomSearchSelectForm/CustomSearchSelectForms';
import { CustomSelectStandalone } from '@ui/Atoms/CustomSelectStandalone/CustomSelectStandalone';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { TableStatus } from '@ui/Atoms/Table/TableStatus';
import { LocalElementSelect } from '@ui/Atoms/LocalElementSelect/LocalElementSelect';
import { ArrowLeftTableIcon } from '@global/icons';
import { PatrimRow } from '../interfaces/patrim.interface';
import { updateEstadoPatrim } from '../services/patrim.service';
import { usePatrim } from '../hooks/usePatrim';

const ESTADO_FILTER_OPTIONS = [
    { value: 'Vigente',        label: 'Vigente' },
    { value: 'En ejecución',   label: 'En ejecución' },
    { value: 'En liquidación', label: 'En liquidación' },
    { value: 'Liquidado',      label: 'Liquidado' },
];

const ESTADO_MODAL_OPTIONS = [
    { value: 0, label: 'Liquidado' },
    { value: 1, label: 'Vigente' },
    { value: 2, label: 'En liquidación' },
    { value: 3, label: 'En ejecución' },
];

const COLUMNS = [
    { id: 1, label: 'Cód. AS400',  width: '130px' },
    { id: 2, label: 'RUC',         width: '160px' },
    { id: 3, label: 'Patrimonio',  width: '420px' },
    { id: 4, label: 'Estado',      width: '160px' },
    { id: 5, label: 'Acciones',    width: '100px' },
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

const EditIcon = () => (
    <svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round'>
        <path d='M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' />
        <path d='M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z' />
    </svg>
);

const CloseCircleIcon = () => (
    <svg width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='1.5'>
        <circle cx='12' cy='12' r='9.25' />
        <path d='M9.5 9.5l5 5M14.5 9.5l-5 5' strokeLinecap='round' />
    </svg>
);

const ReadOnlyField = ({ label, value }: { label: string; value: string }) => (
    <div>
        <label className='block text-sm font-normal text-[#56629C] mb-1'>{label}</label>
        <input
            disabled
            readOnly
            value={value}
            className='h-[50px] w-full cursor-not-allowed rounded-[10px] border border-[#D1DDF1] bg-[#F5F7FA] px-4 text-sm text-[#14205B]'
        />
    </div>
);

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

export const PatrimContainer = () => {
    const {
        control,
        handleSubmit,
        handleLimpiar,
        patrimonioOptions,
        resultados,
        resultadosPagina,
        page,
        size,
        totalPages,
        handleChangePage,
        handleChangeSize,
        actualizarEstadoEnLista,
        cargando,
        hasSearched,
    } = usePatrim();

    const [modalRow, setModalRow] = useState<PatrimRow | null>(null);
    const [nuevoEstado, setNuevoEstado] = useState<number | ''>('');
    const [confirmando, setConfirmando] = useState(false);

    const patrimonioSelect = [
        { value: 'TODOS', label: 'Todos' },
        ...patrimonioOptions,
    ];

    const estadoActualCodigo = modalRow
        ? ESTADO_MODAL_OPTIONS.find(o => o.label === modalRow.estado)?.value ?? ''
        : '';

    const handleAbrirModal = (row: PatrimRow) => {
        setModalRow(row);
        setNuevoEstado(ESTADO_MODAL_OPTIONS.find(o => o.label === row.estado)?.value ?? '');
    };

    const handleCerrarModal = () => {
        setModalRow(null);
        setNuevoEstado('');
    };

    const handleConfirmar = async () => {
        if (!modalRow || nuevoEstado === '') return;
        try {
            setConfirmando(true);
            await updateEstadoPatrim(modalRow.codSubg, nuevoEstado as number);
            const labelNuevo = ESTADO_MODAL_OPTIONS.find(o => o.value === nuevoEstado)?.label ?? '';
            actualizarEstadoEnLista(modalRow.codSubg, labelNuevo);
            handleCerrarModal();
        } catch (error) {
            console.error('Error al actualizar estado:', error);
        } finally {
            setConfirmando(false);
        }
    };

    return (
        <>
            <section className='w-full mx-auto min-h-[calc(100vh-20rem)] bg-white mt-8 rounded-xl border-[#D1DDF1] border text-[#14205B] p-8 flex flex-col gap-6'>
                <form
                    className='grid grid-cols-2 gap-x-4 gap-y-4 lg:grid-cols-5 lg:gap-x-5 items-end'
                    onSubmit={handleSubmit}>

                    <div>
                        <Typography component='label' variant='secondaryLabel'>
                            Patrimonio
                        </Typography>
                        <CustomSearchSelectForms
                            name='patrimonio'
                            control={control}
                            options={patrimonioSelect}
                            isLoading={cargando}
                            placeholder='Seleccione'
                            width='100%'
                        />
                    </div>

                    <CustomInput
                        name='ruc'
                        label='RUC'
                        control={control}
                        placeholder='Digitar RUC'
                        width='100%'
                        variant='secondary'
                        onlyDigits
                        maxLength={11}
                    />

                    <CustomSelectForms
                        name='estado'
                        label='Estado'
                        control={control}
                        options={ESTADO_FILTER_OPTIONS}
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
                        description='Presiona Buscar para listar los patrimonios.'
                    />
                )}

                {hasSearched && resultados.length === 0 && !cargando && (
                    <TableStatus
                        title='Sin resultados'
                        description='No se encontraron patrimonios con los filtros seleccionados.'
                    />
                )}

                {hasSearched && resultados.length > 0 && (
                    <div className='mt-2'>
                        <p className='text-sm text-[#14205B] mb-3 font-medium'>
                            {resultados.length} patrimonio{resultados.length !== 1 ? 's' : ''} encontrado{resultados.length !== 1 ? 's' : ''}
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
                                {resultadosPagina.map((row, idx) => (
                                    <TableRow
                                        key={`${row.codSubg}-${idx}`}
                                        sx={{ backgroundColor: '#FFFFFF' }}>
                                        <CustomTableCell width='130px' align='center'>
                                            {row.codAS400 || '-'}
                                        </CustomTableCell>
                                        <CustomTableCell width='160px'>
                                            {row.ruc || '-'}
                                        </CustomTableCell>
                                        <CustomTableCell width='420px' sx={{ color: '#14205B' }}>
                                            {row.patrimonio}
                                        </CustomTableCell>
                                        <CustomTableCell width='160px'>
                                            {row.estado && <EstadoBadge estado={row.estado} />}
                                        </CustomTableCell>
                                        <CustomTableCell width='100px' align='center'>
                                            <IconButton
                                                size='small'
                                                sx={{ color: '#14205B' }}
                                                onClick={() => handleAbrirModal(row)}>
                                                <EditIcon />
                                            </IconButton>
                                        </CustomTableCell>
                                    </TableRow>
                                ))}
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

            {/* Modal Editar Estado Patrimonio */}
            {modalRow && (
                <div className='fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-6'>
                    <div className='bg-white rounded-[20px] shadow-2xl w-full max-w-[600px] flex flex-col gap-[30px] p-8'>
                        <div className='flex items-center justify-between'>
                            <h2 className='flex items-center gap-2 text-xl font-semibold text-[#14205B]'>
                                <EditIcon />
                                Editar Estado Patrimonio
                            </h2>
                            <button
                                onClick={handleCerrarModal}
                                className='text-[#14205B] hover:text-gray-500 transition-colors'>
                                <CloseCircleIcon />
                            </button>
                        </div>

                        <div className='grid grid-cols-2 gap-4'>
                            <ReadOnlyField label='Cód. AS400' value={modalRow.codAS400 || '-'} />
                            <ReadOnlyField label='RUC' value={modalRow.ruc || '-'} />
                        </div>

                        <ReadOnlyField label='Patrimonio' value={modalRow.patrimonio} />

                        <div>
                            <label className='block text-sm font-normal text-[#56629C] mb-1'>Estado</label>
                            <CustomSelectStandalone
                                value={nuevoEstado === '' ? '' : String(nuevoEstado)}
                                onChange={value => setNuevoEstado(value === '' ? '' : Number(value))}
                                options={ESTADO_MODAL_OPTIONS.map(op => ({ value: String(op.value), label: op.label }))}
                                placeholder='Seleccione'
                                width='100%'
                            />
                        </div>

                        <div className='flex gap-3 justify-end'>
                            <CustomButton
                                type='button'
                                variant='outline'
                                sizes='sm'
                                onClick={handleCerrarModal}
                                disabled={confirmando}>
                                Cancelar
                            </CustomButton>
                            <CustomButton
                                type='button'
                                sizes='sm'
                                disabled={nuevoEstado === '' || nuevoEstado === estadoActualCodigo || confirmando}
                                onClick={handleConfirmar}>
                                {confirmando ? 'Guardando...' : 'Cambiar'}
                            </CustomButton>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};
