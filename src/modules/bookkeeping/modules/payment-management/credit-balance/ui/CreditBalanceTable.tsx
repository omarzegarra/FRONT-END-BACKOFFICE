'use client';

import { useMemo } from "react";
import { CreditBalance } from "../interfaces/response/credit-balance.interface";
import { AdaptiveDataTable, AdaptiveDataTableColumn } from "@ui/Atoms/Table/AdaptiveDataTable";
import { IconButton, Tooltip } from "@mui/material";
import { CardsIcon } from "@global/icons";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";

interface CreditBalanceTableProps {
        data: CreditBalance[];
        loading: boolean;
        totalItems: number;
        totalPages: number;
        page: number;
        size: number;
        setUrlParams: (params: any) => void;
        onSelectBalance: (balance: CreditBalance) => void;
}

const amountFormatter = new Intl.NumberFormat('es-PE', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
});

const formatCurrency = (amount: number, currencyLabel?: string) => {
        const prefix = currencyLabel === 'USD' || currencyLabel === 'Dolares' ? '$/' : 'S/';
        return `${prefix}${amountFormatter.format(amount ?? 0)}`;
};

const formatBank = (name?: string, code?: number) => {
        const bankName = name?.trim();
        if (bankName) return bankName;
        return code ? String(code) : '-';
};

export const CreditBalanceTable = ({
        data,
        loading,
        totalItems,
        totalPages,
        page,
        size,
        setUrlParams,
        onSelectBalance,
}: CreditBalanceTableProps) => {
        const columns = useMemo<AdaptiveDataTableColumn<CreditBalance>[]>(
                () => [
                        {
                                key: 'referencia',
                                label: 'Referencia',
                                align: 'center',
                                minWidth: 130,
                                render: (row) => row.idVuelto,
                        },
                        {
                                key: 'fechaRegistro',
                                label: 'Fecha Pago',
                                align: 'center',
                                minWidth: 120,
                                render: (row) => row.fechaRegistro || '-',
                        },
                        {
                                key: 'cliente',
                                label: 'Cliente',
                                align: 'left',
                                minWidth: 280,
                                render: (row) => (
                                        <div className='flex flex-col'>
                                                <span className='font-semibold text-[#14205B]'>{row.nombreCliente || '-'}</span>
                                                <span className='text-xs text-[#5F7190]'>
                                                        Cod. {row.codigoCliente} | RUC {row.ruc || '-'}
                                                </span>
                                        </div>
                                ),
                        },
                        {
                                key: 'banco',
                                label: 'Banco',
                                align: 'center',
                                minWidth: 100,
                                render: (row) => formatBank(row.nombreBanco, row.codigoBanco),
                        },
                        {
                                key: 'numeroOperacion',
                                label: 'N° Operación',
                                align: 'center',
                                minWidth: 150,
                                render: (row) => row.numeroOperacion || '-',
                        },
                        {
                                key: 'moneda',
                                label: 'Mon.',
                                align: 'center',
                                minWidth: 90,
                                render: (row) => row.moneda,
                        },
                        {
                                key: 'importeOriginal',
                                label: 'Importe original',
                                align: 'right',
                                minWidth: 150,
                                render: (row) => formatCurrency(row.importeOriginal, row.moneda),
                        },
                        {
                                key: 'saldoDisponible',
                                label: 'Saldo disponible',
                                align: 'right',
                                minWidth: 150,
                                render: (row) => (
                                        <span className='font-semibold text-[#1164E7]'>{formatCurrency(row.saldoDisponible, row.moneda)}</span>
                                ),
                        },
                        {
                                key: 'accion',
                                label: 'Acción',
                                align: 'center',
                                minWidth: 100,
                                render: (row) => (
                                        <Tooltip title='Ver facturas para aplicar'>
                                                <IconButton
                                                        size='small'
                                                        onClick={() => onSelectBalance(row)}
                                                        className='bg-[#2C6CB4] hover:bg-[#1164E7] transition-colors'
                                                        style={{ color: '#2C6CB4' }}
                                                >
                                                        <CardsIcon fontSize='medium' />
                                                </IconButton>
                                        </Tooltip>
                                ),
                        },
                ],
                [onSelectBalance]
        );

        return (
                <AdaptiveDataTable
                        data={data}
                        columns={columns}
                        rowKey={(row) => String(row.idVuelto)}
                        loading={loading}
                        emptyTitle='Sin vueltos disponibles'
                        emptyDescription='No existen saldos a favor pendientes.'
                        classNameTable='min-w-[1400px]'
                        maxHeight={460}
                        autoHeightThreshold={5}
                        stickyHeader
                        footer={
                                <div className='mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between'>
                                        <TotalElementSelect totalElement={totalItems} size={size} setUrlParams={setUrlParams} /*options={[5, 10, 20, 50]}*/ />
                                        <PaginationTable totalPages={Math.max(totalPages, 1)} pageParams={page} setUrlParams={setUrlParams} />
                                </div>
                        }
                />
        );
};