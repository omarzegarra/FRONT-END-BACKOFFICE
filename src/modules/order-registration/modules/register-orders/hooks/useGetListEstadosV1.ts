import { useQuery } from "@tanstack/react-query";
import { formatCatalogEstadoAdapter } from "../adapter/format-catalog-adapter";
import { getListEstadosV1 } from "../services/register-order.service";

export const useGetListEstadosV1 = () => {
	const { data: estadosList, isFetching: isFetchingEstados } = useQuery({
		queryKey: ['estados-list-v1'],
		queryFn: async () => {
			const raw = await getListEstadosV1();
			return formatCatalogEstadoAdapter(raw.data);
		},
		initialData: [],
	});

	return {
		estadosList,
		isFetchingEstados,
	};
};
