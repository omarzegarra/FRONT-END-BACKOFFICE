import { CustomModal } from '@ui/CustomModal/CustomModal';
import { useGetOrderDetailV1 } from '../../../hooks/useGetOrderDetailV1';
import { useRegisterOrders } from '../../../provider/RegisterOrdersProvider';
import { Skeleton } from '@mui/material';
import dayjs from 'dayjs';

interface IModalDetailOrderProps {
	isOpen: boolean;
	onClose: () => void;
}

// A diferencia del legacy (idMoneda, código corto "SOL"/"DOL"), el v1 (OrdenDetalleDto.moneda)
// ya trae la descripción completa del catálogo AS400 tal cual ("NUEVO SOL", confirmado en vivo
// el 2026-07-21) — se relabelea a algo más corto para la UI, con fallback al valor crudo si
// aparece una descripción todavía no vista (p.ej. la variante en dólares).
const MONEDA_LABEL: Record<string, string> = { 'NUEVO SOL': 'Soles' };

export const ModalDetailOrder = ({
	isOpen,
	onClose,
}: IModalDetailOrderProps) => {
	const { order } = useRegisterOrders();
	const { orderDetail, isFetchingOrderDetail } = useGetOrderDetailV1();

	const isVenta = order?.operation === 'Venta';
	const isDolares = /D[OÓ]LAR|USD/i.test(orderDetail?.moneda ?? '');
	const currencySymbol = isDolares ? '$' : 'S/';
	const monedaLabel = MONEDA_LABEL[orderDetail?.moneda ?? ''] ?? (isDolares ? 'Dólares' : orderDetail?.moneda ?? '');
	// Broker nacional se muestra como "Nuam" por decisión de negocio (ver BROKER_NAME_TO_CODE_V1 /
	// COUNTRY_TO_BROKER en format-order-list-v1.ts), aunque el detalle traiga broker="Lima".
	const brokerLabel = orderDetail?.broker === 'Lima' ? 'Nuam' : (orderDetail?.broker ?? '');

	const rows = orderDetail
		? [
				{ label: 'Estado', value: order?.status ?? '' },
				{ label: 'Cantidad ejecutada', value: orderDetail.cantidadEjecutada.toLocaleString('en-US') },
				{ label: 'Precio promedio', value: `${currencySymbol} ${orderDetail.precioPromedio.toFixed(2)}` },
				{ label: 'Nro. de orden', value: orderDetail.numeroOrden },
				// "Código SAB" = identificador interno (CSEC11) = orderDetail.id — OJO, no
				// orderDetail.codigoSab, que en v1 duplica numeroOrden (NORD11), no CSEC11
				// (confirmado en vivo el 2026-07-21, ver register-orders.interface.ts).
				{ label: 'Código SAB', value: String(orderDetail.id) },
				{ label: 'Fecha y hora de emisión', value: dayjs(orderDetail.fechaEmision).format('DD/MM/YYYY'), sub: dayjs(orderDetail.fechaEmision).format('HH:mm') },
				// El endpoint no expone una hora de vencimiento (mismo hueco que expirationTime en la
				// grilla, ver format-order-list-v1.ts) — se muestra solo la fecha.
				{ label: 'Fecha y hora de vencimiento', value: dayjs(orderDetail.fechaVencimiento).format('DD/MM/YYYY') },
				{ label: 'Moneda', value: monedaLabel },
				{
					label: 'Operación',
					value: `${isVenta ? 'V' : 'C'} ${orderDetail.cantidadSolicitada.toLocaleString('en-US')} ${orderDetail.emisor} a ${currencySymbol}${orderDetail.precio.toFixed(2)}`,
				},
				{ label: 'Broker', value: brokerLabel },
				{ label: 'Usuario', value: orderDetail.usuario },
				// Sin código de funcionario por separado en v1 (a diferencia de legacy codFunc) —
				// solo el nombre, confirmado como gap aceptado al migrar (2026-07-21).
				{ label: 'Funcionario', value: orderDetail.funcionario },
			]
		: [];

	return (
		<CustomModal
			open={isOpen}
			onClose={onClose}>
			{/* Mismo contenedor px-5 pt-3 pb-6 y título text-2xl font-bold text-[#14205B] que
			   FormDateRangeModal (modal "Exportar excel"), para que ambos modales compartan
			   márgenes y tipografía de título. */}
			<div className='px-5 pt-3 pb-6'>
				<h3 className='text-2xl font-bold text-[#14205B]'>Detalle de la orden</h3>
				<div className='mt-5 bg-[#FAFBFF] p-4 flex items-center justify-between text-sm rounded-2xl'>
					{isFetchingOrderDetail ? (
						<Skeleton
							variant='text'
							width='100%'
						/>
					) : (
						<>
							<span className='text-gray-400'>Tipo de orden</span>
							<span
								style={{
									backgroundColor: isVenta ? '#FEEBEE' : '#E7F7EE',
									color: isVenta ? '#D32F2F' : '#12AC59',
								}}
								className='px-4 py-1 rounded-full font-medium text-sm'>
								{order?.operation}
							</span>
						</>
					)}
				</div>
				<div className='bg-[#FAFBFF] p-4 space-y-4 mt-2.5 rounded-2xl'>
					{isFetchingOrderDetail ? (
						<Skeleton
							variant='text'
							width='100%'
						/>
					) : (
						rows.map((row) => (
							<div
								key={row.label}
								className='text-gray-400 flex items-center justify-between text-sm'>
								<span>{row.label}</span>
								<strong className='flex flex-col items-end'>
									<span>{row.value}</span>
									{row.sub && <span>{row.sub}</span>}
								</strong>
							</div>
						))
					)}
				</div>
			</div>
		</CustomModal>
	);
};
