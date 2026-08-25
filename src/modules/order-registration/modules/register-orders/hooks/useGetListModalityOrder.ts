import { useQuery } from "@tanstack/react-query";
import { formatCatalogOrderAdapter } from "../adapter/format-catalog-adapter";
import { getListModalityOrder } from "../services/register-order.service";

export const useGetListModalityOrder = () => {

	const { data: modalityOrderList, isFetching: isFetchingModalityOrder } = useQuery({
		queryKey: ['modality-order-list'],
		queryFn: async () => {
			const raw = await getListModalityOrder();
			return formatCatalogOrderAdapter(raw.data);
		},
		initialData: [],
	});

	return {
		modalityOrderList,
		isFetchingModalityOrder
	};
};
