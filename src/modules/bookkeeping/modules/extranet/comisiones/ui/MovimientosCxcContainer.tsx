'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArrowLeftIcon, ChevronLeftIcon, ChevronRightIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { TableRow } from '@mui/material';
import Select from 'react-select';
import { CustomButton } from '@ui/Atoms/CustomButton/CustomButton';
import { CustomCheckbox } from '@ui/Atoms/CustomCheckbox/CustomCheckbox';
import { CustomDatePicker } from '@ui/Atoms/CustomDatePicker/CustomDatePicker';
import { CustomSelectForms } from '@ui/Atoms/CustomSelectForm/CustomSelectForms';
import { CustomSearchInput } from '@ui/Atoms/CustomSearchInput/CustomSearchInput';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { toast } from 'react-toastify';
import { useMovimientosCxc, MONEDAS } from '../hooks/useMovimientosCxc';
import { IMovimientoCxc } from '../interfaces/movimientos-cxc.interface';
import { pagarComisionesCxc } from '../services/movimientos-cxc.service';
import { getBankLogo } from 'modules/bookkeeping/modules/provisiones/const/bankLogoMap';
import { getCuentasBancarias } from 'modules/bookkeeping/modules/provisiones/services/provisiones.service';
import { CuentaBancariaOption } from 'modules/bookkeeping/modules/provisiones/interfaces/provisiones.interface';

interface Props {
    onBack: () => void;
}

const COLUMNS = [
    { id: 1, label: 'Nro. Doc. Cliente', width: '160px' },
    { id: 2, label: 'Nombre Cliente', width: '220px' },
    { id: 3, label: 'Nro. Factura', width: '140px' },
    { id: 4, label: 'Descripcion', width: '300px' },
    { id: 5, label: 'Moneda', width: '100px' },
    { id: 6, label: 'Mnt. Factura', width: '120px' },
    { id: 7, label: 'Saldo', width: '120px' },
    { id: 8, label: 'Fecha', width: '120px' },
    { id: 9, label: 'Estado', width: '130px' },
];

const formatDate = (date: string) => {
    if (!date) return '-';
    const [y, m, d] = date.split('-');
    return `${d}/${m}/${y}`;
};

const getCurrencySymbol = (codMoneda: number) => {
    if (codMoneda === 2) return '$';
    return 'S/.';
};

const getRowKey = (row: IMovimientoCxc, index: number) => `${row.id ?? row.numDoc}-${index}`;

const getCurrencyCode = (row: IMovimientoCxc) => row.tipMoneda?.cod ?? row.codMoneda;

const getCurrencyLabel = (row: IMovimientoCxc) => {
    const currencyCode = getCurrencyCode(row);
    return currencyCode === 2 ? 'USD' : 'PEN';
};

const parseAmount = (value?: string | number) => {
    if (typeof value === 'number') return value;
    if (!value) return 0;
    const normalized = value.replace(/,/g, '').replace(/[^\d.-]/g, '');
    return Number(normalized) || 0;
};

const formatAmountInput = (value: number) => value.toFixed(2);

const formatAmountDisplay = (value: number) =>
    new Intl.NumberFormat('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    }).format(value);

const getMovimientoFactura = (row: IMovimientoCxc) => row.sldMov ?? parseAmount(row.strSldMov);

const getMovimientoSaldo = (row: IMovimientoCxc) => row.sldCta ?? parseAmount(row.strSldCta);

const normalizeText = (value?: string) =>
    (value || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\./g, '')
        .toLowerCase();

const isAdministracion = (row: IMovimientoCxc) =>
    /(?:comision|com)\s+(?:de\s+)?administracion/.test(normalizeText(row.dsc));

const isPagado = (row: IMovimientoCxc) => {
    const estado = normalizeText(row.estadoPago || row.estado || row.status);
    return row.est === 2 || getMovimientoSaldo(row) <= 0 || estado.includes('pag');
};

const getEstado = (row: IMovimientoCxc) => {
    if (isPagado(row)) return 'Pagado';

    if (row.estadoPago || row.estado || row.status) {
        const estado = row.estadoPago || row.estado || row.status || '';
        return normalizeText(estado).includes('vig') ? 'Pendiente' : estado;
    }

    if (row.est === 0) return 'Anulado';

    return 'Pendiente';
};

const getEstadoClassName = (estado: string) => {
    const normalized = estado.toLowerCase();

    if (normalized.includes('pag') || normalized.includes('apro')) {
        return 'bg-[#E7F8EF] text-[#0E9F5B]';
    }

    if (normalized.includes('rech') || normalized.includes('anul')) {
        return 'bg-[#FDE8E8] text-[#E02424]';
    }

    return 'bg-[#FFF7C2] text-[#C59700]';
};

const PAYMENT_DESTINATION_SCHEMA = 'PATRIM000';
const PAYMENT_DESTINATION_LABEL = '000 - CORIL ST';
const PAYMENT_DESTINATION_CODE = 22;
const CXC_MOVEMENTS_SCHEMA = 'PATRIM000';
const PAGE_SIZE_OPTIONS = [5, 10, 20, 50];

export const MovimientosCxcContainer = ({ onBack }: Props) => {
    const {
        control,
        handleSubmit,
        isValid,
        watchDateFrom,
        selectedPatrimonio,
        patrimonios,
        isFetchingPatrimonios,
        resultados,
    } = useMovimientosCxc();
    const [selectedRows, setSelectedRows] = useState<string[]>([]);
    const [showPayment, setShowPayment] = useState(false);
    const [cuentasCargo, setCuentasCargo] = useState<CuentaBancariaOption[]>([]);
    const [cuentasDestinoSt, setCuentasDestinoSt] = useState<CuentaBancariaOption[]>([]);
    const [loadingCuentasCargo, setLoadingCuentasCargo] = useState(false);
    const [loadingCuentasDestino, setLoadingCuentasDestino] = useState(false);
    const [cuentaCargo, setCuentaCargo] = useState<CuentaBancariaOption | null>(null);
    const [cuentaDestino, setCuentaDestino] = useState<CuentaBancariaOption | null>(null);
    const [montoPagar, setMontoPagar] = useState('');
    const [isPaying, setIsPaying] = useState(false);
    const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);
    const [currentPage, setCurrentPage] = useState(1);

    useEffect(() => {
        setSelectedRows([]);
        setShowPayment(false);
        setCurrentPage(1);
    }, [resultados]);

    useEffect(() => {
        setCurrentPage(1);
    }, [pageSize]);

    const selectedMovimientos = useMemo(
        () => resultados.filter((row, index) => selectedRows.includes(getRowKey(row, index))),
        [resultados, selectedRows]
    );

    const selectedCurrencyCode = selectedMovimientos.length > 0 ? getCurrencyCode(selectedMovimientos[0]) : null;
    const selectedCurrencyLabel = selectedMovimientos.length > 0 ? getCurrencyLabel(selectedMovimientos[0]) : '';
    const selectedCurrencySymbol = selectedCurrencyCode ? getCurrencySymbol(selectedCurrencyCode) : '';
    const selectedTotalSaldo = selectedMovimientos.reduce((total, movimiento) => total + getMovimientoSaldo(movimiento), 0);
    const montoNumber = parseAmount(montoPagar);
    const isMultiplePayment = selectedMovimientos.length > 1;
    const amountError = useMemo(() => {
        if (!montoPagar) return '';
        if (montoNumber <= 0) return 'El monto debe ser mayor a cero.';
        if (montoNumber > selectedTotalSaldo) return 'El monto no debe superar el saldo.';
        return '';
    }, [montoNumber, montoPagar, selectedTotalSaldo]);

    const indexedResultados = useMemo(
        () => resultados.map((row, index) => ({
            row,
            index,
            key: getRowKey(row, index),
        })),
        [resultados]
    );

    const totalPages = Math.max(1, Math.ceil(resultados.length / pageSize));
    const paginatedResultados = useMemo(() => {
        const startIndex = (currentPage - 1) * pageSize;
        return indexedResultados.slice(startIndex, startIndex + pageSize);
    }, [currentPage, indexedResultados, pageSize]);

    const totalizadores = useMemo(() => {
        const totals = new Map<number, { moneda: number; factura: number; saldo: number }>();

        resultados.forEach((row) => {
            const moneda = getCurrencyCode(row);
            const current = totals.get(moneda) || { moneda, factura: 0, saldo: 0 };
            current.factura += getMovimientoFactura(row);
            current.saldo += getMovimientoSaldo(row);
            totals.set(moneda, current);
        });

        return Array.from(totals.values()).sort((a, b) => a.moneda - b.moneda);
    }, [resultados]);

    const paymentDistribution = useMemo(() => {
        let remainingAmount = montoNumber;

        return [...selectedMovimientos]
            .sort((a, b) => {
                const firstDate = a.fchReg || '';
                const secondDate = b.fchReg || '';
                if (firstDate !== secondDate) return firstDate.localeCompare(secondDate);
                return (a.numDoc || '').localeCompare(b.numDoc || '');
            })
            .map((movimiento) => {
                const saldo = getMovimientoSaldo(movimiento);
                const montoAplicado = Math.min(Math.max(remainingAmount, 0), saldo);
                remainingAmount -= montoAplicado;
                const saldoPendiente = saldo - montoAplicado;

                return {
                    movimiento,
                    montoAplicado,
                    saldoPendiente,
                    isPartial: montoAplicado > 0 && saldoPendiente > 0,
                    isUnpaid: montoAplicado <= 0,
                };
            });
    }, [montoNumber, selectedMovimientos]);

    const hasIncompletePayment = montoNumber > 0 && paymentDistribution.some((item) => item.isPartial || item.isUnpaid);

    const filteredCuentasCargo = useMemo(() => {
        if (!selectedCurrencyCode) return [];
        const moneda = selectedCurrencyCode === 2 ? 'USD' : 'PEN';

        return cuentasCargo.filter((cuenta) =>
            cuenta.monedaNombre === moneda ||
            cuenta.moneda === moneda ||
            (moneda === 'PEN' && cuenta.moneda === 'S/') ||
            (moneda === 'USD' && cuenta.moneda === '$')
        );
    }, [cuentasCargo, selectedCurrencyCode]);

    const filteredCuentasDestino = useMemo(() => {
        if (!selectedCurrencyCode) return [];
        const moneda = selectedCurrencyCode === 2 ? 'USD' : 'PEN';
        return cuentasDestinoSt
            .filter((cuenta) =>
                cuenta.monedaNombre === moneda ||
                cuenta.moneda === moneda ||
                (moneda === 'PEN' && cuenta.moneda === 'S/') ||
                (moneda === 'USD' && cuenta.moneda === '$')
            )
            .map((cuenta) => ({
                ...cuenta,
                value: `st-${cuenta.value}`,
                label: `Cuenta ST - ${cuenta.numero || cuenta.label}`,
            }));
    }, [cuentasDestinoSt, selectedCurrencyCode]);

    useEffect(() => {
        if (!showPayment || !selectedPatrimonio?.libreria) return;

        const loadCuentasCargo = async () => {
            setLoadingCuentasCargo(true);
            setCuentaCargo(null);
            try {
                const cuentas = await getCuentasBancarias(selectedPatrimonio.libreria);
                setCuentasCargo(cuentas);
            } catch (error) {
                setCuentasCargo([]);
                toast.error('No se pudieron cargar las cuentas de cargo.');
            } finally {
                setLoadingCuentasCargo(false);
            }
        };

        loadCuentasCargo();
    }, [showPayment, selectedPatrimonio]);

    useEffect(() => {
        if (!showPayment) return;

        const loadCuentasDestinoSt = async () => {
            setLoadingCuentasDestino(true);
            setCuentaDestino(null);
            try {
                const cuentas = await getCuentasBancarias(PAYMENT_DESTINATION_SCHEMA);
                setCuentasDestinoSt(cuentas);
            } catch (error) {
                setCuentasDestinoSt([]);
                toast.error('No se pudieron cargar las cuentas destino ST.');
            } finally {
                setLoadingCuentasDestino(false);
            }
        };

        loadCuentasDestinoSt();
    }, [showPayment]);

    useEffect(() => {
        if (!showPayment) return;

        if (isMultiplePayment) {
            setMontoPagar(formatAmountInput(selectedTotalSaldo));
        }
    }, [isMultiplePayment, selectedTotalSaldo, showPayment]);

    const selectableRowKeys = useMemo(
        () => paginatedResultados
            .filter(({ row }) => !isPagado(row))
            .map(({ key }) => key),
        [paginatedResultados]
    );
    const allSelectableSelected = selectableRowKeys.length > 0 && selectableRowKeys.every((key) => selectedRows.includes(key));
    const someSelectableSelected = selectableRowKeys.some((key) => selectedRows.includes(key)) && !allSelectableSelected;

    const validateSelection = (rows: IMovimientoCxc[]) => {
        if (rows.length === 0) return true;

        const firstCurrency = getCurrencyCode(rows[0]);
        const hasDifferentCurrency = rows.some((row) => getCurrencyCode(row) !== firstCurrency);
        if (hasDifferentCurrency) {
            toast.warning('Solo puedes seleccionar registros con la misma moneda.');
            return false;
        }

        const adminCount = rows.filter(isAdministracion).length;
        if (adminCount > 1) {
            toast.warning('Solo puedes seleccionar un registro de comision de administracion.');
            return false;
        }

        return true;
    };

    const toggleSelectAll = () => {
        if (allSelectableSelected) {
            setSelectedRows((current) => current.filter((key) => !selectableRowKeys.includes(key)));
            return;
        }

        const nextRows = [
            ...selectedMovimientos,
            ...paginatedResultados
                .filter(({ key, row }) => !selectedRows.includes(key) && !isPagado(row))
                .map(({ row }) => row),
        ];
        if (!validateSelection(nextRows)) return;
        setSelectedRows((current) => Array.from(new Set([...current, ...selectableRowKeys])));
    };

    const toggleSelectRow = (key: string, row: IMovimientoCxc) => {
        if (isPagado(row)) return;
        setSelectedRows((current) => {
            if (current.includes(key)) {
                return current.filter((selectedKey) => selectedKey !== key);
            }

            const nextRows = [
                ...selectedMovimientos,
                row,
            ];

            if (!validateSelection(nextRows)) return current;

            return [...current, key];
        });
    };

    const goToPreviousPage = () => {
        setCurrentPage((page) => Math.max(1, page - 1));
    };

    const goToNextPage = () => {
        setCurrentPage((page) => Math.min(totalPages, page + 1));
    };

    const handlePagar = () => {
        if (selectedMovimientos.length === 0) return;
        if (!selectedPatrimonio) {
            toast.warning('Selecciona un patrimonio antes de continuar.');
            return;
        }
        setShowPayment(true);
    };

    const handleConfirmPayment = async () => {
        if (!cuentaCargo || !cuentaDestino || !montoPagar) {
            toast.warning('Completa los datos del pago.');
            return;
        }

        if (amountError) {
            toast.warning(amountError);
            return;
        }

        if (!cuentaCargo.codigoCuenta || !cuentaDestino.codigoCuenta || !selectedPatrimonio || !selectedCurrencyCode) {
            toast.warning('No se pudo identificar la cuenta bancaria del pago.');
            return;
        }

        try {
            setIsPaying(true);
            const response = await pagarComisionesCxc({
                libreria: CXC_MOVEMENTS_SCHEMA,
                codEmpCargo: Number(selectedPatrimonio.codemp),
                codEmpDestino: PAYMENT_DESTINATION_CODE,
                moneda: selectedCurrencyCode,
                codigoCuentaCargo: cuentaCargo.codigoCuenta,
                codigoCuentaDestino: cuentaDestino.codigoCuenta,
                monto: montoNumber,
                movimientoIds: selectedMovimientos.map((movimiento) => movimiento.id),
                usuario: 'WEB',
            });
            if ((response.statusCodeValue ?? 200) >= 400) {
                toast.error(response.body?.msg || 'No se pudo registrar el pago.');
                return;
            }
            toast.success('Pago registrado correctamente.');
            setShowPayment(false);
            setSelectedRows([]);
            setMontoPagar('');
            handleSubmit();
        } catch (error: any) {
            toast.error(error?.response?.data?.msg || error?.message || 'No se pudo registrar el pago.');
        } finally {
            setIsPaying(false);
        }
    };

    if (showPayment) {
        return (
            <section className='w-full mx-auto min-h-[calc(100vh-20rem)] bg-white rounded-xl border border-[#1164E7] text-[#14205B] p-8 flex flex-col gap-8'>
                <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
                    <button
                        type='button'
                        onClick={() => setShowPayment(false)}
                        className='inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#14205B]'>
                        <ArrowLeftIcon className='h-5 w-5' />
                        Anterior
                    </button>

                    <h1 className='text-xl font-semibold'>Pagar</h1>

                    <div className='hidden md:block w-[92px]' />
                </div>

                <div className='grid grid-cols-1 gap-5 lg:grid-cols-5'>
                    <div className='flex flex-col gap-2'>
                        <label className='text-sm font-medium'>Patrimonio</label>
                        <div className='flex min-h-[42px] items-center rounded-md border border-[#A9B8D3] bg-[#F5F8FF] px-3 text-sm'>
                            {selectedPatrimonio?.label || '-'}
                        </div>
                    </div>

                    <div className='flex flex-col gap-2'>
                        <label className='text-sm font-medium'>Cuenta cargo</label>
                        <Select
                            options={filteredCuentasCargo}
                            isLoading={loadingCuentasCargo}
                            placeholder={loadingCuentasCargo ? 'Cargando cuentas...' : 'Seleccione'}
                            value={cuentaCargo}
                            onChange={(selected) => setCuentaCargo(selected)}
                            isClearable
                            menuPortalTarget={typeof window !== 'undefined' ? document.body : null}
                            formatOptionLabel={(option) => (
                                <div className='flex items-center gap-3 text-sm'>
                                    <img
                                        src={getBankLogo(option.banco)}
                                        alt='Banco'
                                        className='h-5 w-8 object-contain'
                                    />
                                    <span>{option.numero || option.label}</span>
                                    <span className='ml-auto font-semibold text-[#14205B]'>{option.monedaNombre}</span>
                                </div>
                            )}
                        />
                    </div>

                    <div className='flex flex-col gap-2'>
                        <label className='text-sm font-medium'>Patrimonio destino</label>
                        <div className='flex min-h-[42px] items-center rounded-md border border-[#A9B8D3] bg-[#F5F8FF] px-3 text-sm'>
                            {PAYMENT_DESTINATION_LABEL}
                        </div>
                    </div>

                    <div className='flex flex-col gap-2'>
                        <label className='text-sm font-medium'>Cuenta destino</label>
                        <Select
                            options={filteredCuentasDestino}
                            isLoading={loadingCuentasDestino}
                            placeholder={loadingCuentasDestino ? 'Cargando cuentas...' : 'Seleccione'}
                            value={cuentaDestino}
                            onChange={(selected) => setCuentaDestino(selected)}
                            isClearable
                            menuPortalTarget={typeof window !== 'undefined' ? document.body : null}
                            formatOptionLabel={(option) => (
                                <div className='flex items-center gap-3 text-sm'>
                                    <img
                                        src={getBankLogo(option.banco)}
                                        alt='Banco'
                                        className='h-5 w-8 object-contain'
                                    />
                                    <span>{option.numero || option.label}</span>
                                    <span className='ml-auto font-semibold text-[#14205B]'>{option.monedaNombre}</span>
                                </div>
                            )}
                        />
                    </div>

                    <div className='flex flex-col gap-2'>
                        <label className='text-sm font-medium'>Monto</label>
                        <div className='flex min-h-[42px] rounded-md border border-[#A9B8D3] bg-white'>
                            <span className='flex items-center border-r border-[#D1DDF1] px-3 text-sm font-semibold'>
                                {selectedCurrencySymbol}
                            </span>
                            <input
                                value={montoPagar}
                                onChange={(event) => setMontoPagar(event.target.value)}
                                className='w-full rounded-md px-3 text-sm outline-none disabled:bg-[#F5F8FF]'
                                inputMode='decimal'
                                placeholder='Digite monto'
                            />
                        </div>
                        {amountError && (
                            <p className='text-xs font-medium text-[#E02424]'>{amountError}</p>
                        )}
                    </div>
                </div>

                <div className='rounded-lg border border-[#D1DDF1] p-4'>
                    <p className='mb-3 text-sm font-semibold'>
                        {selectedMovimientos.length} registro{selectedMovimientos.length !== 1 ? 's' : ''} seleccionado{selectedMovimientos.length !== 1 ? 's' : ''} ({selectedCurrencyLabel})
                    </p>
                    {hasIncompletePayment && (
                        <div className='mb-3 rounded-md border border-[#F9D878] bg-[#FFF9DB] px-3 py-2 text-sm font-medium text-[#8A6A00]'>
                            El monto ingresado no cubre todos los registros seleccionados. Se aplicará primero a la factura más antigua y los registros sin alcance quedarán pendientes.
                        </div>
                    )}
                    <div className='grid gap-2'>
                        {paymentDistribution.map(({ movimiento, montoAplicado, saldoPendiente, isPartial, isUnpaid }, index) => (
                            <div
                                key={getRowKey(movimiento, index)}
                                className='grid grid-cols-1 gap-2 rounded-md bg-[#F5F8FF] p-3 text-sm lg:grid-cols-[1fr_120px_120px_120px_160px]'>
                                <span className='font-medium'>{movimiento.dsc?.trim()}</span>
                                <span>Factura: {selectedCurrencySymbol} {movimiento.strSldMov}</span>
                                <span>Saldo: {selectedCurrencySymbol} {movimiento.strSldCta}</span>
                                <span>Pago: {selectedCurrencySymbol} {formatAmountDisplay(montoAplicado)}</span>
                                <span className={`font-semibold ${isUnpaid || isPartial ? 'text-[#C59700]' : 'text-[#0E9F5B]'}`}>
                                    {isUnpaid
                                        ? 'No se pagará'
                                        : isPartial
                                            ? `Pago parcial, queda ${selectedCurrencySymbol} ${formatAmountDisplay(saldoPendiente)}`
                                            : 'Pago completo'}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className='flex justify-end gap-3'>
                    <CustomButton
                        type='button'
                        variant='outline'
                        sizes='sm'
                        onClick={() => setShowPayment(false)}>
                        Cancelar
                    </CustomButton>
                    <CustomButton
                        type='button'
                        sizes='sm'
                        onClick={handleConfirmPayment}
                        disabled={!cuentaCargo || !cuentaDestino || !montoPagar || Boolean(amountError) || isPaying}
                        className='disabled:!bg-[#A9B8D3] disabled:cursor-not-allowed'>
                        {isPaying ? 'Pagando...' : 'Pagar'}
                    </CustomButton>
                </div>
            </section>
        );
    }

    return (
        <section className='w-full mx-auto min-h-[calc(100vh-20rem)] bg-white rounded-xl border-[#D1DDF1] border text-[#14205B] p-8 flex flex-col gap-6'>
            <div className='flex flex-col gap-4 md:flex-row md:items-center md:justify-between'>
                <h1 className='text-xl font-semibold'>Movimientos de Cuentas CXC ST</h1>

                <CustomButton
                    type='button'
                    variant='outline-icon'
                    sizes='sm'
                    onClick={onBack}
                    className='w-fit'>
                    <ArrowLeftIcon className='w-5 h-5' />
                    Atras
                </CustomButton>
            </div>

            <form
                className='grid grid-cols-2 gap-x-4 gap-y-4 lg:grid-cols-6 lg:gap-x-5 items-end'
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
                    disabled={!isValid}
                    className='w-full disabled:!bg-[#A9B8D3] disabled:cursor-not-allowed'>
                    <span className='inline-flex items-center justify-center gap-2'>
                        <MagnifyingGlassIcon className='h-5 w-5' />
                        Buscar
                    </span>
                </CustomButton>

                <CustomButton
                    type='button'
                    disabled={selectedMovimientos.length === 0}
                    onClick={handlePagar}
                    className='w-full disabled:!bg-[#A9B8D3] disabled:cursor-not-allowed'>
                    Pagar
                </CustomButton>
            </form>

            {resultados.length > 0 && (
                <div className='mt-2'>
                    <div className='mb-4 flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between'>
                        <p className='text-sm text-[#14205B] font-medium'>
                            {resultados.length} registro{resultados.length !== 1 ? 's' : ''} encontrado{resultados.length !== 1 ? 's' : ''}
                        </p>

                        <div className='flex flex-col gap-2 text-sm text-[#14205B] lg:items-end'>
                            {totalizadores.map((total) => (
                                <div
                                    key={total.moneda}
                                    className='flex flex-wrap gap-x-6 gap-y-1 font-semibold'>
                                    {totalizadores.length > 1 && (
                                        <span>{total.moneda === 2 ? 'USD' : 'PEN'}</span>
                                    )}
                                    <span>
                                        Total factura: {getCurrencySymbol(total.moneda)} {formatAmountDisplay(total.factura)}
                                    </span>
                                    <span>
                                        Total saldo: {getCurrencySymbol(total.moneda)} {formatAmountDisplay(total.saldo)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <CustomTableContainer classNameTable='table-auto w-max min-w-full' data={paginatedResultados.map(({ row }) => row)}>
                        <CustomTableHead>
                            <TableRow>
                                <CustomTableCell
                                    align='center'
                                    width='56px'
                                    className='text-white !font-medium whitespace-nowrap'>
                                    <CustomCheckbox
                                        checked={allSelectableSelected}
                                        indeterminate={someSelectableSelected}
                                        onChange={toggleSelectAll}
                                        disabled={selectableRowKeys.length === 0}
                                    />
                                </CustomTableCell>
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
                            {paginatedResultados.map(({ row, index, key }) => {
                                const estado = getEstado(row);
                                const pagado = isPagado(row);

                                return (
                                    <TableRow
                                        key={key}
                                        sx={{ backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#F5F8FF' }}>
                                        <CustomTableCell align='center' width='56px'>
                                            <CustomCheckbox
                                                checked={selectedRows.includes(key)}
                                                onChange={() => toggleSelectRow(key, row)}
                                                disabled={pagado}
                                            />
                                        </CustomTableCell>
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
                                        <CustomTableCell align='center' width='100px'>
                                            {getCurrencyLabel(row)}
                                        </CustomTableCell>
                                        <CustomTableCell align='center' width='120px'>
                                            <span className='font-medium text-[#14205B] mr-1'>
                                                {getCurrencySymbol(getCurrencyCode(row))}
                                            </span>
                                            {row.strSldMov}
                                        </CustomTableCell>
                                        <CustomTableCell align='center' width='120px'>
                                            <span className='font-medium text-[#14205B] mr-1'>
                                                {getCurrencySymbol(getCurrencyCode(row))}
                                            </span>
                                            {row.strSldCta}
                                        </CustomTableCell>
                                        <CustomTableCell align='center' width='120px'>
                                            {formatDate(row.fchReg)}
                                        </CustomTableCell>
                                        <CustomTableCell align='center' width='130px'>
                                            <span className={`inline-flex min-w-[92px] justify-center rounded-md px-3 py-2 text-sm font-semibold ${getEstadoClassName(estado)}`}>
                                                {estado}
                                            </span>
                                        </CustomTableCell>
                                    </TableRow>
                                );
                            })}
                        </CustomTableBody>
                    </CustomTableContainer>

                    <div className='mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between'>
                        <div className='flex items-center gap-2 text-sm font-medium text-[#14205B]'>
                            <span>Mostrar</span>
                            <select
                                value={pageSize}
                                onChange={(event) => setPageSize(Number(event.target.value))}
                                className='h-9 rounded-md border border-[#A9B8D3] bg-white px-3 text-sm font-semibold outline-none'>
                                {PAGE_SIZE_OPTIONS.map((size) => (
                                    <option key={size} value={size}>
                                        {size}
                                    </option>
                                ))}
                            </select>
                            <span>registros</span>
                        </div>

                        <div className='rounded-lg bg-white p-2 flex items-center gap-x-3'>
                            <button
                                type='button'
                                onClick={goToPreviousPage}
                                disabled={currentPage === 1}
                                className='flex h-8 w-11 items-center justify-center rounded-lg bg-[#F1F7FF] text-[#1164E7] hover:bg-[#1164E7] hover:text-white disabled:cursor-not-allowed disabled:text-[#A9B8D3] disabled:hover:bg-[#F1F7FF]'>
                                <ChevronLeftIcon className='h-4 w-4' />
                            </button>
                            <button
                                type='button'
                                onClick={goToNextPage}
                                disabled={currentPage === totalPages}
                                className='flex h-8 w-11 items-center justify-center rounded-lg bg-[#F1F7FF] text-[#1164E7] hover:bg-[#1164E7] hover:text-white disabled:cursor-not-allowed disabled:text-[#A9B8D3] disabled:hover:bg-[#F1F7FF]'>
                                <ChevronRightIcon className='h-4 w-4' />
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};
