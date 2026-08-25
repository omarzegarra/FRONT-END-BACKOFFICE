import { useQuery } from "@tanstack/react-query";
import { formatCatalogOrderAdapter } from "../adapter/format-catalog-adapter";
import { getListOperationType } from "../services/register-order.service";

export const useGetListOperationType = () => {
	const { data: operationTypeList, isFetching: isFetchingOperationType } = useQuery({
		queryKey: ['operation-type-list'],
		queryFn: async () => {
			const raw = await getListOperationType();
			return formatCatalogOrderAdapter(raw.data);
		},
		initialData: [],
	});

	return {
		operationTypeList,
		isFetchingOperationType
	};
};
