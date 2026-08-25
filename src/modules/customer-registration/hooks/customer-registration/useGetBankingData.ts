import { useQuery } from "@tanstack/react-query";
import { selectCatalogAdapter, selectCatalogFormatDataBank } from "modules/customer-registration/adapter/customer-registration.adapter";
import { getCurrency, getFinanciaryEntity, getTypeAccount } from "modules/customer-registration/services/customer-registration.service";

export const useGetBankingData = () => {

	const { data: financialEntitiesData = [], isFetching: isFetchingFinancialEntitiesData } = useQuery({
		queryKey: ['financiaryEntity'],
		queryFn: async () => {
			const data = await getFinanciaryEntity();
			const formatData = selectCatalogFormatDataBank(data.data);
			return selectCatalogAdapter(formatData);
		}
	});

	const { data: currenciesData = [], isFetching: isFetchingCurrencies } = useQuery({
		queryKey: ['currency'],
		queryFn: async () => {
			const data = await getCurrency();
			const formatData = selectCatalogFormatDataBank(data.data);
			return selectCatalogAdapter(formatData);
		}
	});

	const { data: typeAccountData = [], isFetching: isFetchingTypeAccount } = useQuery({
		queryKey: ['typeAccount'],
		queryFn: async () => {
			const data = await getTypeAccount();
			const formatData = selectCatalogFormatDataBank(data.data);
			return selectCatalogAdapter(formatData);
		}
	});

	return {
		financialEntitiesData,
		isFetchingFinancialEntitiesData,
		currenciesData,
		isFetchingCurrencies,
		typeAccountData,
		isFetchingTypeAccount
	};
};
