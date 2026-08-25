'use client';

import { useMemo } from "react";
import { AppliedOperationsReportRow } from "../interfaces/response/applied-operations-report-row.interface";
import { AdaptiveDataTable, AdaptiveDataTableColumn } from "@ui/Atoms/Table/AdaptiveDataTable";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";

interface AppliedOperationsReportTableProps {
	data: AppliedOperationsReportRow[];
	isLoading: boolean;
	page: number;
	size: number;
	totalItems: number;
	totalPages: number;
	setUrlParams: (params: { page?: number; size?: number }) => void;
}

const amountFormatter = new Intl.NumberFormat('es-PE', {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2,
});

const getEstadoClass = (estado: AppliedOperationsReportRow['estado']): string => {
	if (estado === 'PAGADO') return 'bg-[#DDF8E7] text-[#2F9E44]';
	return 'bg-[#FFF3CD] text-[#D89B00]';
};

const getEstadoLabel = (estado: AppliedOperationsReportRow['estado']): string => {
	if (estado === 'PAGADO') return 'Pagado';
	return 'Pago Parcial';
};

export const AppliedOperationsReportTable = ({
	data,
	isLoading,
	page,
	size,
	totalItems,
	totalPages,
	setUrlParams,
}: AppliedOperationsReportTableProps) => {
	const columns = useMemo<AdaptiveDataTableColumn<AppliedOperationsReportRow>[]>(
		() => [
			{
				key: 'numeroOperacion',
				label: 'N° Operación',
				align: 'center',
				minWidth: 140,
				cellSx: { color: '#1D4ED8', fontWeight: 700 },
				render: (row) => row.numeroOperacion,
			},
			{
				key: 'fechaAplicada',
				label: 'Fecha Aplicada',
				align: 'center',
				minWidth: 120,
				render: (row) => row.fechaAplicada,
			},
			{
				key: 'fechaEmision',
				label: 'Fecha Emisión',
				align: 'center',
				minWidth: 120,
				render: (row) => row.fechaEmision,
			},
			{
				key: 'banco',
				label: 'Banco',
				align: 'center',
				minWidth: 80,
				render: (row) => row.banco,
			},
			{
				key: 'moneda',
				label: 'Moneda',
				align: 'center',
				minWidth: 80,
				render: (row) => row.moneda,
			},
			{
				key: 'cuenta',
				label: 'Cuenta',
				align: 'left',
				minWidth: 160,
				render: (row) => row.cuenta,
			},
			{
				key: 'importeOperacion',
				label: 'Imp. Operación',
				align: 'right',
				minWidth: 130,
				cellSx: { fontWeight: 700, color: '#23314D' },
				render: (row) => amountFormatter.format(row.importeOperacion),
			},
			{
				key: 'importeAplicadoSoles',
				label: 'Imp. Aplic. S/',
				align: 'right',
				minWidth: 130,
				render: (row) => row.importeAplicadoSoles > 0
					? `S/ ${amountFormatter.format(row.importeAplicadoSoles)}`
					: '-',
			},
			{
				key: 'importeAplicadoDolares',
				label: 'Imp. Aplic. $',
				align: 'right',
				minWidth: 130,
				render: (row) => row.importeAplicadoDolares > 0
					? `$ ${amountFormatter.format(row.importeAplicadoDolares)}`
					: '-',
			},
			{
				key: 'importeMonetizadoSoles',
				label: 'Monetizado (S/)',
				align: 'right',
				minWidth: 140,
				cellSx: { color: '#166534', fontWeight: 600 },
				render: (row) => `S/ ${amountFormatter.format(row.importeMonetizadoSoles ?? 0)}`,
			},
			{
				key: 'clientes',
				label: 'Cliente(s)',
				align: 'left',
				minWidth: 200,
				cellSx: { maxWidth: 240, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' },
				render: (row) => row.clientes,
			},
			{
				key: 'estado',
				label: 'Estado',
				align: 'center',
				minWidth: 120,
				render: (row) => (
					<span
						className={`inline-flex min-w-[100px] items-center justify-center rounded-[8px] px-3 py-2 text-sm font-semibold ${getEstadoClass(row.estado)}`}
					>
						{getEstadoLabel(row.estado)}
					</span>
				),
			},
		],
		[]
	);

	return (
		<AdaptiveDataTable
			data={data}
			columns={columns}
			rowKey={(row) => String(row.idRegistro)}
			loading={isLoading}
			emptyTitle='Sin registros'
			emptyDescription='No se encontraron operaciones aplicadas en el período seleccionado.'
			classNameTable='min-w-[1500px] rounded-[18px] border-[#D7E7FB] bg-white'
			maxHeight={560}
			autoHeightThreshold={5}
			stickyHeader
			rowSx={{ '&:hover': { backgroundColor: '#F8FBFF' } }}
			footer={
				<div className='mt-2 flex flex-col gap-4 px-2 pb-1 pt-3 lg:flex-row lg:items-center lg:justify-between'>
					<TotalElementSelect
						totalElement={totalItems}
						size={size}
						setUrlParams={setUrlParams}
						// options={[10, 20, 50, 100]}
					/>
					<PaginationTable
						totalPages={Math.max(totalPages, 1)}
						pageParams={page}
						setUrlParams={setUrlParams}
					/>
				</div>
			}
		/>
	);
};