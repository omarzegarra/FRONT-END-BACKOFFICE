import { useQuery } from "@tanstack/react-query";
import {
	selectCatalogAdapter,
	selectCatalogFormatData,
} from "modules/customer-registration/adapter/customer-registration.adapter";
import { getTypesRelationships } from "modules/customer-registration/services/customer-registration.service";

export const useGetTypesRelationships = () => {
	const { data: dataTypesRelationships = [], isFetching: isFetchingTypesRelationships } =
		useQuery({
			queryKey: ["types-relationships-catalog"],
			queryFn: async () => {
				const response = await getTypesRelationships();
				const data = selectCatalogFormatData(response.data);
				return selectCatalogAdapter(data);
			},
		});

	return {
		dataTypesRelationships,
		isFetchingTypesRelationships,
	};
};

