import { useQuery } from "@tanstack/react-query";
import { getClientsBySearch } from "../services/register-order.service";
import { formatCatalogClientByCartaAdapter } from "../adapter/format-catalog-adapter";

export const useGetListClients = (search: string) => {
	const { data: clientsList = [], isFetching: isFetchingClients } = useQuery({
		queryKey: ['clients-list', { search }],
		queryFn: async () => {
			const raw = await getClientsBySearch(search);
			return formatCatalogClientByCartaAdapter(raw.data);
		},
		initialData: [],
		enabled: !!search && search.trim().length > 0,
	});

	return {
		clientsList,
		isFetchingClients
	};
};
