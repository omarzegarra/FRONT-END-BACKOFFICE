import { Tooltip } from '@mui/material';
import { EyeIcon, PencilEditIcon, TrashIcon } from '@global/icons';
import { CustomTableCell } from '@ui/Atoms/Table/CustomTableCell';
import { useRegisterOrders } from '../../../provider/RegisterOrdersProvider';
import { IOrderApprovalFormat } from 'modules/order-registration/interface/approval.interface';
import { OrderStatusChip } from 'modules/order-registration/ui/components/OrderStatusChip';

// Confirmado en docs/figma-images/HU - Editar orden/Registrar ordenes - opciones botones.png:
// en estos 3 estados, Editar y Anular DESAPARECEN de la fila (no se renderizan, no solo se
// deshabilitan) — solo queda Ver. El resto de estados (Ingresada, Parcialmente ejecutada, etc.)
// los mantiene habilitados.
// "Anulada" queda como alias temporal de "Cancelada" (label correcto, ver orderStatusStyles.ts) hasta
// que el backend corrija EstadoOrdenV1Resolver/ListadoService — sin esto, una orden cancelada
// dejaría de estar protegida por este gate apenas el backend siga mandando el label viejo.
// "Cancelada - NT" (orden sin transmisión, ver orderStatusStyles.ts) es funcionalmente una Cancelada —
// mismo gate. "Ingresada - NT" no se agrega acá a propósito: sigue siendo editable, igual que
// "Ingresada" (el "- NT" solo indica que se registró sin transmisión, no cambia su editabilidad).
const ESTADOS_NO_EDITABLES = ['Ejecutada', 'Anulada', 'Cancelada', 'Cancelada - NT', 'Rechazada'];

interface RowRegisterOrdersProps {
	order: IOrderApprovalFormat;
}

export const RowRegisterOrders = ({ order }: RowRegisterOrdersProps) => {
	const { openModalManageOrder, openModalDetailsOrder, openModalCancelOrder } =
		useRegisterOrders();
	const isEditableState = !ESTADOS_NO_EDITABLES.includes(order.status);
	// Fila optimista (ver useModalManageOrder.ts) — todavía no tiene csec11 real, así que Ver
	// (que sí depende de csec11 vía useGetOrderDetailV1, aunque no se deshabilita por eso para
	// filas reales) fallaría contra la API. Editar/Anular ya quedan cubiertos por el gate de
	// csec11 existente más abajo, sin necesitar este flag.
	const isOptimistic = Boolean(order.isOptimistic);

	return (
		<>
			{/* Alineación confirmada por Figma (2026-08-19): todas las celdas a la izquierda, salvo
			   Estado y Acciones. */}
			<CustomTableCell align='left'>
				{/* PYMS-1727 (DoD): la columna solo muestra el código — el nombre aparece al hover,
				   no al lado. */}
				<Tooltip
					arrow
					title={order.clientName}>
					<span>{order.clientCode}</span>
				</Tooltip>
			</CustomTableCell>
			<CustomTableCell align='left'>
				<div>{order.entryDate}</div>
				{order.entryTime && <div style={{ color: '#777EA0', fontSize: '0.8em' }}>{order.entryTime}</div>}
			</CustomTableCell>
			<CustomTableCell align='left'>
				<div>{order.expirationDate}</div>
				{order.expirationTime && <div style={{ color: '#777EA0', fontSize: '0.8em' }}>{order.expirationTime}</div>}
			</CustomTableCell>
			<CustomTableCell align='left'>
				{order.marketType}
			</CustomTableCell>
			<CustomTableCell align='left'>
				{(() => {
					const sideCode = order.operation === 'Compra' ? 'C' : 'V';
					const isCompra = sideCode === 'C';
					const currency = order.market === 'USA' ? '$' : 'S/';
					const qty = Number(order.quantityTitles).toLocaleString('en-US');
					// Precio de mercado: el backend persiste/devuelve precio=0 para estas órdenes (ver
					// CLAUDE.md raíz, "resolverPrecioMercadoDesdeMarketData()" retirado el 2026-08-05) —
					// mostrar "S/0"/"$0" no tiene sentido de negocio. Confirmado por diseño/Figma
					// (2026-08-19): mostrar "MERCADO" en vez de moneda+precio.
					const isMarketPrice = Number(order.unitPrice) === 0;
					return (
						<span className='text-sm'>
							<strong style={{ color: isCompra ? '#12AC59' : '#D32F2F' }}>{sideCode}</strong>
							{` ${qty} ${order.securityCode} @ ${isMarketPrice ? 'MERCADO' : `${currency}${order.unitPrice}`}`}
						</span>
					);
				})()}
			</CustomTableCell>
			<CustomTableCell align='left'>
				{Number(order.executedQuantity).toLocaleString('en-US')}
			</CustomTableCell>
			<CustomTableCell align='left'>
				{order.market === 'USA' ? '$' : 'S/'}
				{order.averagePrice}
			</CustomTableCell>
			<CustomTableCell align='center'>
				<OrderStatusChip status={order.status} />
			</CustomTableCell>
			<CustomTableCell align='center'>
				<div className='flex items-center justify-center gap-4'>
					{/* Ver es de solo lectura — se habilita sin esperar el fix de csec11 (a diferencia de
					   Editar/Anular, que sí escriben en el AS400 y quedan bloqueados hasta que el
					   identificador de fila esté disponible; ver CLAUDE.md raíz). */}
					<button
						type='button'
						disabled={isOptimistic}
						title={isOptimistic ? 'Orden en proceso — esperando confirmación' : undefined}
						className={isOptimistic ? 'opacity-40 cursor-not-allowed' : ''}
						onClick={() => openModalDetailsOrder(order)}>
						<EyeIcon />
					</button>
					{isEditableState && (
						<button
							type='button'
							disabled={!order.csec11 || isOptimistic}
							title={isOptimistic ? 'Orden en proceso — esperando confirmación' : !order.csec11 ? 'No disponible temporalmente — pendiente de un identificador en la API v1' : undefined}
							className={!order.csec11 || isOptimistic ? 'opacity-40 cursor-not-allowed' : ''}
							onClick={() => openModalManageOrder(order)}>
							<PencilEditIcon />
						</button>
					)}
					{isEditableState && (
						<button
							type='button'
							disabled={!order.csec11 || isOptimistic}
							title={isOptimistic ? 'Orden en proceso — esperando confirmación' : !order.csec11 ? 'No disponible temporalmente — pendiente de un identificador en la API v1' : undefined}
							className={!order.csec11 || isOptimistic ? 'opacity-40 cursor-not-allowed' : ''}
							onClick={() => openModalCancelOrder(order)}>
							<TrashIcon />
						</button>
					)}
				</div>
			</CustomTableCell>
		</>
	);
};
