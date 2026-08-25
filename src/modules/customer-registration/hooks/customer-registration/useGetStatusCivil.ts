import { useQuery } from "@tanstack/react-query";
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter";
import { getStatusCivil } from "modules/customer-registration/services/customer-registration.service";

export const useGetStatusCivil = () => {
	const statusCivilQuery = useQuery({
		queryKey: ["status-civil"],
		queryFn: async () => {
			const data = await getStatusCivil();
			const format = selectCatalogFormatData(data.data);
			return selectCatalogAdapter(format);
		},
	});

	return {
		...statusCivilQuery
	};
};
