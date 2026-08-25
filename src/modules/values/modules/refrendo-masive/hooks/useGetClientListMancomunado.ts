import { useQuery } from "@tanstack/react-query";
import { getClientsListMancomunado } from "../services/refrendo-masive.service";
import { formatCatalogMancomunadaAdapter } from "../adapter/refrendo-masive.adapter";

export const useGetClientListMancomunado = (codClient: string, hasClientRep: boolean) => {
	const { data: clientsListMancomunado, isFetching: isFetchingClientsMancomunado } = useQuery({
		queryKey: ['get-client-list-mancomunado', { codClient }],
		queryFn: async () => {
			const raw = await getClientsListMancomunado(codClient);
			return formatCatalogMancomunadaAdapter(raw.data);
		},
		enabled: !!codClient
	});

	return {
		clientsListMancomunado,
		isFetchingClientsMancomunado
	};
};
