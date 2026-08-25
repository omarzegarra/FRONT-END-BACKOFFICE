import { useQuery } from "@tanstack/react-query";
import { getListCompaniesProfiling } from "../services/profiling.service";
import { formatSelectCompanyAdapter2 } from "modules/values/modules/custody/adapter/format-select-custody.adapter";

export const useGetListCompaniesProfiling = () => {

	const { data: listCompaniesProfiling, isFetching: isFetchingListCompaniesProfiling } = useQuery({
		queryKey: ['list-companies-profiling'],
		queryFn: async () => {
			const raw = await getListCompaniesProfiling();
			return formatSelectCompanyAdapter2(raw);
		},
		initialData: []
	});

	return {
		listCompaniesProfiling,
		isFetchingListCompaniesProfiling
	};
};
