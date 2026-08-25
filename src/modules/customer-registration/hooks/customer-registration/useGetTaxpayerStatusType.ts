import { useQuery } from "@tanstack/react-query";
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter";
import { getTaxpayerStatusType } from "modules/customer-registration/services/customer-registration.service";

export const useGetTaxpayerStatusType = () => {
	const taxpayerStatusType = useQuery({
		queryKey: ["taxpayer-status-type"],
		queryFn: async () => {
			const data = await getTaxpayerStatusType();
			const formatData = selectCatalogFormatData(data.data);
			return selectCatalogAdapter(formatData);
		}
	});

	return {
		...taxpayerStatusType,
		data: taxpayerStatusType.data || []
	};
};