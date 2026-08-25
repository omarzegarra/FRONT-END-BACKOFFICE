'use client';

import { useMemo } from "react";
import { PaymentMassProcessingRow } from "../interfaces/payment-mass-processing-row.interface";
import { AdaptiveDataTable, AdaptiveDataTableColumn } from "@ui/Atoms/Table/AdaptiveDataTable";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";

interface PaymentMassProcessingTableProps {
	data: PaymentMassProcessingRow[];
	selectedRows: string[];
	onToggleRow: (row: PaymentMassProcessingRow, checked: boolean) => void;
	onToggleAll: (checked: boolean) => void;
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

const statusClassName: Record<PaymentMassProcessingRow['estado'], string> = {
	Pendiente: 'bg-[#FFF3CD] text-[#D89B00]',
	Procesado: 'bg-[#DDF8E7] text-[#2F9E44]',
};

const getCurrencyPrefix = (codigoMoneda: string | null) => {
	if (codigoMoneda?.trim() === '2') {
		return '$';
	}
	return 'S/';
};

export const PaymentMassProcessingTable = ({
	data,
	selectedRows,
	onToggleRow,
	onToggleAll,
	isLoading,
	page,
	size,
	totalItems,
	totalPages,
	setUrlParams,
}: PaymentMassProcessingTableProps) => {
	const columns = useMemo<AdaptiveDataTableColumn<PaymentMassProcessingRow>[]>(
		() => [
			{
				key: 'nro',
				label: 'Nro',
				align: 'center',
				minWidth: 72,
				cellSx: { color: '#1D4ED8', fontWeight: 700 },
				render: (row) => row.nro,
			},
			{
				key: 'numeroOperacion',
				label: 'Nro. Operación',
				align: 'left',
				minWidth: 130,
				render: (row) => row.numeroOperacion,
			},
			// {
			// 	key: 'referenciaAs400',
			// 	label: 'Ref. AS400',
			// 	align: 'left',
			// 	minWidth: 120,
			// 	render: (row) => row.referenciaAs400,
			// },
			{
				key: 'fecha',
				label: 'Fecha Operación',
				align: 'center',
				minWidth: 110,
				render: (row) => row.fecha,
			},
			{
				key: 'glosa',
				label: 'Glosa',
				align: 'left',
				minWidth: 180,
				cellSx: {
					maxWidth: 210,
					overflow: 'hidden',
					textOverflow: 'ellipsis',
					whiteSpace: 'nowrap',
				},
				render: (row) => row.glosa,
			},
			{
				key: 'banco',
				label: 'Banco',
				align: 'left',
				minWidth: 150,
				render: (row) => row.banco,
			},
			{
				key: 'cuenta',
				label: 'Cuenta',
				align: 'left',
				minWidth: 170,
				render: (row) => row.cuenta,
			},
			{
				key: 'monto',
				label: 'Importe Operación',
				align: 'right',
				minWidth: 110,
				cellSx: { fontWeight: 700, color: '#23314D' },
				render: (row) => `${getCurrencyPrefix(row.codigoMoneda)}${amountFormatter.format(row.monto)}`,
			},
			{
				key: 'estado',
				label: 'Estado',
				align: 'center',
				minWidth: 120,
				render: (row) => (
					<span
						className={`inline-flex min-w-[104px] items-center justify-center rounded-[8px] px-3 py-2 text-sm font-semibold ${statusClassName[row.estado]}`}
					>
						{row.estado}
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
			rowKey={(row) => row.id}
			loading={isLoading}
			emptyTitle='Sin resultados para los filtros aplicados'
			emptyDescription='Ajusta la búsqueda para consultar operaciones de pago masivo.'
			classNameTable='min-w-[1180px] overflow-hidden rounded-[18px] border-[#D7E7FB] bg-white'
			maxHeight={560}
			autoHeightThreshold={5}
			stickyHeader
			rowSx={{
				'&:hover': {
					backgroundColor: '#F8FBFF',
				},
			}}
			selection={{
				selectedRowKeys: selectedRows,
				onToggleRow,
				onToggleAll,
				canSelectRow: (row) => row.seleccionable,
				selectAllLabel: 'Seleccionar todas las operaciones',
				rowLabel: (row) => `Seleccionar operación ${row.numeroOperacion}`,
			}}
			footer={
				<div className='mt-2 flex flex-col gap-4 px-2 pb-1 pt-3 lg:flex-row lg:items-center lg:justify-between'>
					<TotalElementSelect
						totalElement={totalItems}
						size={size}
						setUrlParams={setUrlParams}
						// options={[5, 10, 20, 50]}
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