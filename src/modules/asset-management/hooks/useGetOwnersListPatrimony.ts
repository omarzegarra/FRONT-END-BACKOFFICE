import { useQuery } from "@tanstack/react-query";
import { getOwnersListAssetManagement } from "../services/asset-management.service";
import { formatOwnerAssetAdapter } from "../adapter/format-product-asset.adapter";

export const useGetOwnersListPatrimony = () => {
	const { data: ownersList, isFetching: isFetchingOwners } = useQuery({
		queryKey: ["get-owners-list-asset-management"],
		queryFn: async () => {
			const raw = await getOwnersListAssetManagement();
			return formatOwnerAssetAdapter(raw.data);
		},
		initialData: [],
	});

	return {
		ownersList,
		isFetchingOwners
	};
};
