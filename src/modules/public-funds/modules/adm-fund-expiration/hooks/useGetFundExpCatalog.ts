import { useQuery } from "@tanstack/react-query";
import { getListCatalogoVencimiento } from "../services/fund-expiration.service";
import { formatToSelectCatalog } from "../adapter/fund-expiration.adapter";


export const useGetFundExpCatalog = (type: string) => {

	const { data: listCatalog, isFetching: isFetchingListCatalog } = useQuery({
		queryKey: ['getListCatalogFundExp', type],
		queryFn: async () => {
			const raw = await getListCatalogoVencimiento(type);
			return formatToSelectCatalog(raw.data)
		},
		enabled: !!type,
		initialData: []
	});

	return {
		listCatalog,
		isFetchingListCatalog
	};
}