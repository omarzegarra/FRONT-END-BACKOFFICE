import { useQuery } from '@tanstack/react-query';
import { getOrderByOrderNumber } from 'modules/order-registration/services/order-registration.service';
import { useRegisterOrders } from '../provider/RegisterOrdersProvider';

export const useGetOrderDetail = () => {

	const { order } = useRegisterOrders();

	const { data: orderDetail, isFetching: isFetchingOrderDetail } = useQuery({
		queryKey: ['order-detail'],
		queryFn: async () => {
			const raw = await getOrderByOrderNumber({
				codCliente: order.clientCode,
				nroOrdenGen: order.csec11
			});

			return raw.data;
		},
		initialData: null,
		enabled: !!order
	});

	return {
		orderDetail,
		isFetchingOrderDetail
	};
};
