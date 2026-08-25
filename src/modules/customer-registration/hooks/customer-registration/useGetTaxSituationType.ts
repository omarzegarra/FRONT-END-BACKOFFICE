import { useQuery } from "@tanstack/react-query";
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter";
import { getTaxSituationType } from "modules/customer-registration/services/customer-registration.service";

export const useGetTaxSituationType = () => {
	const taxSituationType = useQuery({
		queryKey: ["tax-situation-type"],
		queryFn: async () => {
			const data = await getTaxSituationType();
			const formatData = selectCatalogFormatData(data.data);
			return selectCatalogAdapter(formatData);
		}
	});

	return {
		...taxSituationType,
		data: taxSituationType.data || []
	};
};