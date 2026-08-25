import { useQuery } from "@tanstack/react-query";
import { getNewTypePatrimonies } from "../services/asset-management.service";
import { formatNewProductAssetAdapter } from "../adapter/format-product-asset.adapter";

export const useGetNewTypePatrimonies = () => {
	const { data: productList, isFetching: isFetchingProductList } = useQuery({
		queryKey: ["get-new-type-patrimonies"],
		queryFn: async () => {
			const raw = await getNewTypePatrimonies();
			const data = formatNewProductAssetAdapter(raw.data);
			return data;
		},
		initialData: [],
	});

	return {
		productList,
		isFetchingProductList
	};
};