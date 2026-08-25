import { useQuery } from "@tanstack/react-query";
import { getListStatus } from "../services/subscription.service";
import { formatCatalogListStatus } from "../../../adapter/public-fund-adapter";


export const useGetListStatus = () => {
	const { data: statusList } = useQuery({
			queryKey: ['saf-public-funds-status'],
			queryFn: async () => {
				const raw = await getListStatus();
				return formatCatalogListStatus(raw.data);
			},
			initialData: [],
		});

	return {
		statusList
	};
}