import { useQuery } from "@tanstack/react-query";
import { getListStatus } from "../services/subscription.service";
import { formatCatalogListStatus } from "modules/mutual-funds/adapter/mutual-funds.adapter";


export const useGetListStatus = () => {
	const { data: statusList } = useQuery({
			queryKey: ['saf-mutual-funds-status'],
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