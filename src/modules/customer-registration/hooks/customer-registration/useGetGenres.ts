import { useQuery } from "@tanstack/react-query";
import { selectCatalogAdapter, selectCatalogFormatData } from "modules/customer-registration/adapter/customer-registration.adapter";
import { getGenres } from "modules/customer-registration/services/customer-registration.service";

export const useGetGenres = () => {
	const genresQuery = useQuery({
		queryKey: ["genres"],
		queryFn: async () => {
			const data = await getGenres();
			const format = selectCatalogFormatData(data.data);
			return selectCatalogAdapter(format);
		},
	});

	return {
		...genresQuery
	};
};
