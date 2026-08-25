import { useQuery } from "@tanstack/react-query";
import { getListCatalogByPrefixType } from "../services/fund-expiration.service";
import { formatToSelectCatalog } from "../adapter/fund-expiration.adapter";


export const useGetCatalogByPrefixType = (prefixType: string) => {

	const { data: listCatalog, isFetching: isFetchingListCatalog } = useQuery({
		queryKey: ['getListCatalogByPrefixType', prefixType],
		queryFn: async () => {
			const raw = await getListCatalogByPrefixType(prefixType);
			return formatToSelectCatalog(raw.data)
		},
		enabled: !!prefixType,
		initialData: []
	});

	return {
		listCatalog,
		isFetchingListCatalog
	};
}