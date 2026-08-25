import { useQuery } from "@tanstack/react-query";
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter";
import { getCompanyPurpose } from "modules/customer-registration/services/customer-registration.service";

export const useGetCompanyPurpose = () => {
	const companyPurpose = useQuery({
		queryKey: ['company-purpose'],
		queryFn: async () => {
			const raw = await getCompanyPurpose();
			const formatted = selectCatalogFormatData(raw.data);
			return selectCatalogAdapter(formatted);
		}
	});

	return {
		...companyPurpose,
		data: companyPurpose.data || [],
	};
};
