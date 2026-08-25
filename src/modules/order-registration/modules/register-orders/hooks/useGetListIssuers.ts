import { useQuery } from "@tanstack/react-query";
import { getListIssuers } from "../services/register-order.service";
import { formatIssuerAdapter } from "../adapter/format-catalog-adapter";

export const useGetListIssuers = (search: string) => {
	const { data: issuersList, isFetching: isFetchingIssuers } = useQuery({
		queryKey: ['issuers-list', { search }],
		queryFn: async () => {
			const raw = await getListIssuers(search);
			return formatIssuerAdapter(raw.data);
		},
		initialData: [],
	});

	return {
		issuersList,
		isFetchingIssuers
	};
};
