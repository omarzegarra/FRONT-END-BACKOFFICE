import { useQuery } from "@tanstack/react-query";
import { getListMarketOperations } from "../services/register-order.service";
import { formatCatalogOrderAdapter } from "../adapter/format-catalog-adapter";

export const useGetListMarketOperations = () => {
	const { data: marketOperationsList, isFetching: isFetchingMarketOperations } = useQuery({
		queryKey: ['market-operations-list'],
		queryFn: async () => {
			const raw = await getListMarketOperations();
			return formatCatalogOrderAdapter(raw.data);
		},
		initialData: [],
	});

	return {
		marketOperationsList,
		isFetchingMarketOperations
	};
};
