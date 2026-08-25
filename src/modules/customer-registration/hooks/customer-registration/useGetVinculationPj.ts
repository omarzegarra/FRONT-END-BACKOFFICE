import { useQuery } from "@tanstack/react-query";
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter";
import { getVinculacionPj } from "modules/customer-registration/services/customer-registration.service";

export const useGetVinculationPj = () => {
	const { data: dataTypesVinculationPj = [], isFetching: isFetchingTypesVinculationPj } =
		useQuery({
			queryKey: ["types-vinculation-pj-catalog"],
			queryFn: async () => {
				const response = await getVinculacionPj();
				const data = selectCatalogFormatData(response.data);
				return selectCatalogAdapter(data);
			},
		});

	return {
		dataTypesVinculationPj,
		isFetchingTypesVinculationPj,
	};
};