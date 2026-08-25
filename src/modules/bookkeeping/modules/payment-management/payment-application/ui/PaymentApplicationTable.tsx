'use client';

import { AdaptiveDataTable, AdaptiveDataTableColumn } from "@ui/Atoms/Table/AdaptiveDataTable";
import { UnidentifiedBankDeposit } from "../interfaces/response/unidentified-bank-deposit.interface";
import { IconButton, Tooltip } from "@mui/material";
import { CardsIcon } from "@global/icons";
import { TotalElementSelect } from "@ui/Atoms/TotalElementSelect/TotalElementSelect";
import { PaginationTable } from "@ui/Atoms/PaginationTable/PaginationTable";

interface PaymentApplicationTableProps {
	data: UnidentifiedBankDeposit[];
	loading: boolean;
	totalItems: number;
	totalPages: number;
	page: number;
	size: number;
	setUrlParams: (params: { page?: number; size?: number }) => void;
	onViewDeposit: (row: UnidentifiedBankDeposit) => void;
	onManagePayment: (row: UnidentifiedBankDeposit) => void;
	pageSizeOptions?: number[];
}

const amountFormatter = new Intl.NumberFormat('es-PE', {
	minimumFractionDigits: 2,
	maximumFractionDigits: 2,
});

const buildClientSummary = (row: UnidentifiedBankDeposit) => {
	if (!row.clientePrincipalTexto?.trim()) {
		return '-';
	}
	return row.clientePrincipalTexto;
};

const resolveEstado = (estadoProceso: string | null) => {
	if (estadoProceso === 'Desaplicado') {
		return {
			label: 'Desaplicado',
			className: 'bg-[#FDECEC] text-[#C62828]',
		};
	}

	if (estadoProceso === 'Desaplicado parcial') {
		return {
			label: 'Desaplicado parcial',
			className: 'bg-[#FFF1E6] text-[#C96A00]',
		};
	}

	if (estadoProceso === 'Pagado') {
		return {
			label: 'Pagado',
			className: 'bg-[#E8F7EE] text-[#12AC59]',
		};
	}

	return {
		label: 'Pendiente',
		className: 'bg-[#FFF4D8] text-[#C88900]',
	};
};

export const PaymentApplicationTable = ({
	data,
	loading,
	totalItems,
	totalPages,
	page,
	size,
	setUrlParams,
	onViewDeposit,
	onManagePayment,
	pageSizeOptions = [5, 10, 20, 50],
}: PaymentApplicationTableProps) => {
	const columns: AdaptiveDataTableColumn<UnidentifiedBankDeposit>[] = [
		{
			key: 'fechaDeposito',
			label: 'Fecha Emisión',
			align: 'center',
			minWidth: 130,
			render: (row) => row.fechaDeposito,
		},
		{
			key: 'numeroOperacion',
			label: 'Nro. Operación',
			align: 'center',
			minWidth: 170,
			render: (row) => row.numeroOperacion || '-',
		},
		{
			key: 'banco',
			label: 'Banco',
			align: 'center',
			minWidth: 180,
			render: (row) => row.nombreBanco || String(row.codigoBanco),
		},
		{
			key: 'moneda',
			label: 'Moneda',
			align: 'center',
			minWidth: 110,
			render: (row) => row.moneda || String(row.codigoMoneda),
		},
		{
			key: 'cuenta',
			label: 'Cuenta',
			align: 'left',
			minWidth: 210,
			render: (row) => row.cuenta,
		},
		{
			key: 'importeDepositado',
			label: 'Importe operación',
			align: 'right',
			minWidth: 140,
			render: (row) => `${row.moneda === 'Soles' ? 'S/' : '$/'}${amountFormatter.format(row.importeDepositado)}`,
		},
		{
			key: 'clientePrincipalTexto',
			label: 'N° y nombre de cliente',
			align: 'left',
			minWidth: 260,
			render: (row) => buildClientSummary(row),
		},
		{
			key: 'estadoProceso',
			label: 'Estado',
			align: 'center',
			minWidth: 150,
			render: (row) => {
				const estado = resolveEstado(row.estadoProceso);
				return (
					<span className={`inline-flex min-w-[108px] items-center justify-center rounded-lg px-3 py-2 text-xs font-medium ${estado.className}`}>
						{estado.label}
					</span>
				);
			},
		},
		{
			key: 'accion',
			label: 'Acción',
			align: 'center',
			minWidth: 120,
			render: (row) => {
				const canManage = row.estadoProceso === 'Pendiente' || row.estadoProceso === 'Desaplicado';
				return (
					<div className='flex items-center justify-center gap-2'>
						<Tooltip title='Ver depósito'>
							<IconButton size='small' onClick={() => onViewDeposit(row)}>
								{/* <VisibilityOutlinedIcon fontSize='medium' style={{ color: '#2C6CB4' }} /> */}
							</IconButton>
						</Tooltip>
						{canManage ? (
							<Tooltip title='Gestionar aplicación'>
								<IconButton size='small' onClick={() => onManagePayment(row)} sx={{ color: '#2C6CB4' }}>
									<CardsIcon fontSize='medium' />
								</IconButton>
							</Tooltip>
						) : null}
					</div>
				);
			},
		},
	];

	return (
		<AdaptiveDataTable
			data={data}
			columns={columns}
			rowKey={(row) => `${row.idRegistro}-${row.secuencia}`}
			loading={loading}
			emptyTitle='Sin registros para el período seleccionado'
			emptyDescription='Ajusta los filtros para revisar otros depósitos bancarios no identificados.'
			classNameTable='min-w-[1280px]'
			maxHeight={560}
			autoHeightThreshold={10}
			stickyHeader
			footer={
				<div className='mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between'>
					<TotalElementSelect
						totalElement={totalItems}
						size={size}
						setUrlParams={setUrlParams}
						// options={pageSizeOptions}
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