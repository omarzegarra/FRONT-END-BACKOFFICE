import { useQuery } from "@tanstack/react-query";
import { formatCatalogBrokerAdapter } from "../adapter/format-catalog-adapter";
import { getListBrokersV1 } from "../services/register-order.service";

export const useGetListBrokersV1 = () => {
	const { data: brokersList, isFetching: isFetchingBrokers } = useQuery({
		queryKey: ['brokers-list-v1'],
		queryFn: async () => {
			const raw = await getListBrokersV1();
			return formatCatalogBrokerAdapter(raw.data);
		},
		initialData: [],
	});

	return {
		brokersList,
		isFetchingBrokers,
	};
};
