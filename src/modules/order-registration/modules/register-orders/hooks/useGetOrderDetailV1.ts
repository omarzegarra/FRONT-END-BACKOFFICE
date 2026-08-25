import { useQuery } from '@tanstack/react-query';
import { obtenerOrdenV1 } from '../services/register-order.service';
import { useRegisterOrders } from '../provider/RegisterOrdersProvider';

// Dedicado al modal "Detalle de la orden" (ModalDetailOrder.tsx). No reemplaza a
// useGetOrderDetail (legacy) — ese sigue alimentando el populate-effect del modal Editar, que
// depende de campos (idTipoOrdenWeb, idClaseMerca, cantDias, observacion, ...) que OrdenDetalleDto
// (v1) no expone.
export const useGetOrderDetailV1 = () => {

	const { order } = useRegisterOrders();

	const { data: orderDetail, isFetching: isFetchingOrderDetail } = useQuery({
		queryKey: ['order-detail-v1', order?.csec11],
		queryFn: async () => {
			const raw = await obtenerOrdenV1(order.csec11);

			return raw.data;
		},
		initialData: null,
		enabled: !!order?.csec11
	});

	return {
		orderDetail,
		isFetchingOrderDetail
	};
};
