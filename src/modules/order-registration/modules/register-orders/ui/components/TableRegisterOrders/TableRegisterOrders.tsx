import { Skeleton, TableRow } from '@mui/material';
import { SearchIcon } from '@global/icons';
import { CustomTableContainer } from '@ui/Atoms/Table/CustomTableContainer';
import { CustomTableHead } from '@ui/Atoms/Table/CustomTableHead';
import { TABLE_REGISTER_ORDERS_COLUMNS } from '../../../const';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { CustomTableBody } from '@ui/Atoms/Table/CustomTableBody';
import { RowRegisterOrders } from './RowRegisterOrders';
import { TotalElementSelect } from '@ui/Atoms/TotalElementSelect/TotalElementSelect';
import { PaginationTable } from '@ui/Atoms/PaginationTable/PaginationTable';
import { useTableRegisterOrders } from './useTableRegisterOrders';

// Anchos confirmados contra el Figma ("Registrar ordenes grilla llena.png", 2026-08-19) — la
// tabla usa table-fixed (CustomTableContainer), así que el ancho de la cabecera fija el ancho
// real de toda la columna. issueDate/expirationDate/market/executedQuantity/averagePrice quedan
// angostos a propósito: en el Figma sus cabeceras aparecen partidas en 2 líneas ("Fecha/Hora" /
// "de emisión", "Cantidad" / "ejecutada", etc.) por columnas más angostas que las demás.
// operation, en cambio, necesita más ancho que el resto para no cortar/wrappear el texto
// "C 4,336 FICRPS17 @ $103.770". status ya quedó ajustado (ver fix anterior, chip de 140px).
const COLUMN_WIDTHS: Record<string, string> = {
	customer: '200px',
	issueDate: '110px',
	expirationDate: '110px',
	market: '110px',
	operation: '240px',
	executedQuantity: '110px',
	averagePrice: '110px',
	status: '172px',
	actions: '200px',
};

export const TableRegisterOrders = () => {
	const {
		dataTable,
		isFetchingDataTable,
		setUrlParams,
		totalElements,
		totalPages,
		urlParams,
	} = useTableRegisterOrders();

	return (
		<div className='space-y-5'>
			{isFetchingDataTable ? (
				<Skeleton
					variant='rectangular'
					height={450}
				/>
			) : dataTable.length === 0 ? (
				<div className='rounded-[10px] border border-dashed border-gray-300 bg-white px-6 py-36 text-center'>
					<div className='mx-auto mb-4 inline-flex items-center justify-center rounded-full bg-blue-100 p-4 shadow-sm'>
						<SearchIcon
							className='text-xl'
							fill='#14205B'
							sx={{ fontSize: 'inherit' }}
						/>
					</div>
					<p className='text-xl font-semibold text-blue-400'>No hay órdenes registradas</p>
					<p className='mt-2 text-md text-gray-500'>Usa el buscador para consultar órdenes existentes o ingresa una nueva órden.</p>
				</div>
			) : (
				<CustomTableContainer data={dataTable}>
					<CustomTableHead>
						<TableRow>
							{TABLE_REGISTER_ORDERS_COLUMNS.map((col) => (
								<CustomTableCell
									// Alineación confirmada por Figma (2026-08-19): todas las cabeceras a la
									// izquierda, salvo "Acciones".
									align={col.id === 'actions' ? 'center' : 'left'}
									width={COLUMN_WIDTHS[col.id] ?? '200px'}
									key={col.id}>
									{col.label}
								</CustomTableCell>
							))}
						</TableRow>
					</CustomTableHead>
					<CustomTableBody>
						{dataTable.map((order, index) => (
							<TableRow key={index}>
								<RowRegisterOrders order={order} />
							</TableRow>
						))}
					</CustomTableBody>
				</CustomTableContainer>
			)}

			{isFetchingDataTable ? (
				<Skeleton
					variant='rectangular'
					width='100%'
					height={50}
				/>
			) : dataTable.length === 0 ? null : (
				<div className=' flex justify-between'>
					<TotalElementSelect
						totalElement={totalElements}
						setUrlParams={setUrlParams}
						size={urlParams.size}
					/>
					<PaginationTable
						totalPages={totalPages}
						setUrlParams={setUrlParams}
						pageParams={urlParams.page}
					/>
				</div>
			)}
		</div>
	);
};
