import { useQuery } from '@tanstack/react-query';
import { getListBrokersOrder } from '../services/register-order.service';
import { formatCatalogOrderAdapter } from '../adapter/format-catalog-adapter';

export const useGetListBrokersOrder = () => {
	const { data: brokersList, isFetching: isFetchingBrokers } = useQuery({
		queryKey: ['brokers-list'],
		queryFn: async () => {
			const raw = await getListBrokersOrder();
			return formatCatalogOrderAdapter(raw.data);
		},
		initialData: [],
	});

	return {
		brokersList,
		isFetchingBrokers
	};
};
