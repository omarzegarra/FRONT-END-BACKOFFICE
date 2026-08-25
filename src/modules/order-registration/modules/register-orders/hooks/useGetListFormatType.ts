import { useQuery } from "@tanstack/react-query";
import { formatCatalogOrderAdapter } from "../adapter/format-catalog-adapter";
import { getListFormatType } from "../services/register-order.service";

export const useGetListFormatType = () => {
	const { data: formatTypeList, isFetching: isFetchingFormatType } = useQuery({
		queryKey: ['format-type-list'],
		queryFn: async () => {
			const raw = await getListFormatType();
			return formatCatalogOrderAdapter(raw.data);
		},
		initialData: [],
	});

	return {
		formatTypeList,
		isFetchingFormatType
	};
};
