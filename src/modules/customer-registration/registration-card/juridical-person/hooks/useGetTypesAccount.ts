import { useQuery } from "@tanstack/react-query";
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter";
import { getTypesAccountJurical } from "modules/customer-registration/services/jurical-person.service";

export const useGetTypesAccountJurical = () => {
	const typesAccountQuery = useQuery({
		queryKey: ["types-account-jurical"],
		queryFn: async () => {
			const data = await getTypesAccountJurical();
			const formatData = selectCatalogFormatData(data.data);
			return selectCatalogAdapter(formatData);
		},
		initialData: []
	});

	return {
		...typesAccountQuery
	};
};
