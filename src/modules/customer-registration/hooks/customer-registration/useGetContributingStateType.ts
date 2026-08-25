import { useQuery } from "@tanstack/react-query";
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter";
import { getContributingStateType } from "modules/customer-registration/services/customer-registration.service";

export const useGetContributingStateType = () => {
	const contributingStateType = useQuery({
		queryKey: ["contributing-state-type"],
		queryFn: async () => {
			const data = await getContributingStateType();
			const formatData = selectCatalogFormatData(data.data);
			return selectCatalogAdapter(formatData);
		}
	});

	return {
		...contributingStateType,
		data: contributingStateType.data || []
	};
};