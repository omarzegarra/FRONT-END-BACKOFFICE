import { useQuery } from "@tanstack/react-query";
import { formatCatalogMotivoAnulacionAdapter } from "../adapter/format-catalog-adapter";
import { getListMotivosAnulacionV1 } from "../services/register-order.service";

export const useGetListMotivosAnulacion = () => {
	const { data: motivosAnulacionList, isFetching: isFetchingMotivosAnulacion } = useQuery({
		queryKey: ['motivos-anulacion-list-v1'],
		queryFn: async () => {
			const raw = await getListMotivosAnulacionV1();
			return formatCatalogMotivoAnulacionAdapter(raw.data);
		},
		initialData: [],
	});

	return {
		motivosAnulacionList,
		isFetchingMotivosAnulacion,
	};
};
