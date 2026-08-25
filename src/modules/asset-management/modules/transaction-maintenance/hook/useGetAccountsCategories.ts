import { formatGetAccountsCategoriesAdapter } from '../adapter/format-get-accounts-categories.adapter';
import { getAccountsCategories } from '../services/transaction.service';
import { useQuery } from '@tanstack/react-query';

export const useGetAccountsCategories = () => {
	const { data: { debe: DebeCategories, haber: HaberCategories }, isFetching: isFetchingAccounts } = useQuery({
		queryKey: ['accounts-categories'],
		queryFn: async () => {
			const raw = await getAccountsCategories();
			return formatGetAccountsCategoriesAdapter(raw.data);
		},
		initialData: { debe: [], haber: [] },
	});

	return {
		DebeCategories,
		HaberCategories,
		isFetchingAccounts
	};
};
