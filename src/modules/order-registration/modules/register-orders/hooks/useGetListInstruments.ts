import { useQuery } from '@tanstack/react-query';
import { getListIssuers } from '../services/register-order.service';
import { IEmisorV1 } from '../interfaces/register-orders.interface';
import { BROKER_TO_COUNTRY_ISO } from '../adapter/format-order-list-v1';

export const useGetListInstruments = (search: string, market: string) => {
	const { data: instrumentsList = [], isFetching: isFetchingInstruments } = useQuery({
		queryKey: ['instruments-list', { search, market }],
		queryFn: async () => {
			const raw = await getListIssuers(search);
			const items: IEmisorV1[] = raw.data ?? [];
			const filtered = market
				? items.filter((i) => i.codigoPais === BROKER_TO_COUNTRY_ISO[market.toUpperCase()])
				: items;
			return filtered.map((i) => ({
				value: i.nemonico,
				label: i.nombre,
				data: i,
			}));
		},
		initialData: [],
		enabled: search.length >= 2,
	});

	return { instrumentsList, isFetchingInstruments };
};
