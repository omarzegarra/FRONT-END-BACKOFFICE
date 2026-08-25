import { useQuery } from '@tanstack/react-query';
import { getReasonsList } from '../services/table-approval.service';
import { formatCatalogOrderAdapter } from '../../register-orders/adapter/format-catalog-adapter';

export const useGetReasonsList = () => {

	const { data: reasonsList, isFetching: isFetchingReasons } = useQuery({
		queryKey: ['reasonsList'],
		queryFn: async () => {
			const raw = await getReasonsList();
			return formatCatalogOrderAdapter(raw.data);
		},
		initialData: [],
	});

	return {
		reasonsList,
		isFetchingReasons
	};
};
