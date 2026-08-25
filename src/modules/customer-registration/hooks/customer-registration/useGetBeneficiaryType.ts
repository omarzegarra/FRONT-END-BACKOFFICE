import { useQuery } from "@tanstack/react-query";
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter";
import { getBeneficiaryType } from "modules/customer-registration/services/customer-registration.service";

export const useGetBeneficiaryType = () => {
	const { data = [], ...beneficiaryTypeQuery } = useQuery({
		queryKey: ["beneficiary-type"],
		queryFn: async () => {
			const data = await getBeneficiaryType();
			const format = selectCatalogFormatData(data.data);
			return selectCatalogAdapter(format);
		},
	});

	return {
		...beneficiaryTypeQuery,
		data
	};
};
