import { useQuery } from '@tanstack/react-query';
import { getListOrderType } from '../services/register-order.service';
import { formatCatalogOrderAdapter } from '../adapter/format-catalog-adapter';

export const useGetListOrderType = () => {
	const { data: orderTypeList, isFetching: isFetchingOrderType } = useQuery({
		queryKey: ['order-type-list'],
		queryFn: async () => {
			const raw = await getListOrderType();
			return formatCatalogOrderAdapter(raw.data);
		},
		initialData: [],
	});

	return {
		orderTypeList,
		isFetchingOrderType
	};
};
