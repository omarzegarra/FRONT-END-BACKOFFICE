import { useQuery } from "@tanstack/react-query";
import { formatCatalogOrderAdapter } from "../adapter/format-catalog-adapter";
import { getListTiposPrecioV1 } from "../services/register-order.service";

export const useGetListPriceType = () => {
	const { data: priceTypeList, isFetching: isFetchingPriceType } = useQuery({
		queryKey: ['price-type-list'],
		queryFn: async () => {
			const raw = await getListTiposPrecioV1();
			return formatCatalogOrderAdapter(raw.data);
		},
		initialData: [],
	});

	return {
		priceTypeList,
		isFetchingPriceType
	};
};
