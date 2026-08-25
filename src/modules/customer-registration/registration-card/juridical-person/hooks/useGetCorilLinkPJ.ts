import { useQuery } from '@tanstack/react-query';
import { getCorilLinkPJ } from 'modules/customer-registration/services/jurical-person.service';
import { useCompanyStore } from '../../company-type/store/useCompanyStore';
import { selectCatalogAdapter, selectCatalogFormatData } from 'modules/customer-registration/adapter/customer-registration.adapter';

export const useGetCorilLinkPJ = () => {

	const company = useCompanyStore((state) => state.company);

	const corilLinkPJQuery = useQuery({
		queryKey: ['coril-link-pj', { company }],
		queryFn: async () => {
			const raw = await getCorilLinkPJ(company);
			const formatData = selectCatalogFormatData(raw.data);
			return selectCatalogAdapter(formatData);
		},
		enabled: company !== '',
	});

	return {
		...corilLinkPJQuery,
		data: corilLinkPJQuery.data || [],
	};
};
