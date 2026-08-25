import { useQuery } from "@tanstack/react-query";
import { getProductListAssetManagement } from "../services/asset-management.service";
import { formatProductAssetAdapter } from "../adapter/format-product-asset.adapter";

export const useGetProductListPatrimony = () => {
	const { data: productList, isFetching: isFetchingProductList } = useQuery({
		queryKey: ["get-product-list-asset-management"],
		queryFn: async () => {
			const raw = await getProductListAssetManagement();
			const data = formatProductAssetAdapter(raw.data);
			return data;
		},
		initialData: [],
	});

	return {
		productList,
		isFetchingProductList
	};
};
