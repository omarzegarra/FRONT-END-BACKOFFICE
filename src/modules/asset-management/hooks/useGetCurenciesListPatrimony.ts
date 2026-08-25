import { useQuery } from "@tanstack/react-query";
import { getCurrenciesListAssetManagement } from "../services/asset-management.service";
import { createSelectAdapter } from "@global/adapters/create-select-adapter";

export const useGetCurenciesListPatrimony = () => {
	const { data: currenciesList, isFetching: isFetchingCurrencies } = useQuery({
		queryKey: ["currencies-list"],
		queryFn: async () => {
			const raw = await getCurrenciesListAssetManagement();
			const format = createSelectAdapter("iso", "iso");
			return format(raw.data);
		},
	});

	return {
		currenciesList,
		isFetchingCurrencies
	};
};
