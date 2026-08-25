import { useQuery } from "@tanstack/react-query";
import { getFiltersListRefrendo } from "../services/refrendo-masive.service";
import { formatCatalogOrderAdapter } from "modules/order-registration/modules/register-orders/adapter/format-catalog-adapter";

export const useGetFiltersListRefrendo = () => {
	const { data: filtersListRefrendo, isFetching: isFetchingFiltersListRefrendo } = useQuery({
		queryKey: ['get-filters-list-refrendo'],
		queryFn: async () => {
			const raw = await getFiltersListRefrendo();
			return formatCatalogOrderAdapter(raw.data);
		},
		initialData: [],
	});

	return {
		filtersListRefrendo,
		isFetchingFiltersListRefrendo
	};
};
