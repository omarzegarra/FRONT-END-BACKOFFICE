import { useQuery } from "@tanstack/react-query";
import { formatToSelectOption } from "../adapter/client-fundexp.adapter";
import { getListOptionsFilters } from "../services/client-fundexp.service";
import { IParamFiltersRequest } from "../interfaces/client-fundexp.interface";
import { FUNDEXPIRATIONS_KIND_FILTERS } from "../const";

export const useGetSelectFilters = (request: IParamFiltersRequest) => {

	const triggerQuery = 
		(request.kind === FUNDEXPIRATIONS_KIND_FILTERS.COMMERCIAL_OFFICER && !!request.idDistributor) ||
		(request.kind === FUNDEXPIRATIONS_KIND_FILTERS.PARTICIPANT && (!!request.idOfficer || !!request.idDistributor)) ||
		request.kind === FUNDEXPIRATIONS_KIND_FILTERS.INVESTMENT_FUND || 
		(request.kind === FUNDEXPIRATIONS_KIND_FILTERS.DISTRIBUTOR && !!request.username);

	const { data: listOptionsSelect, isFetching: isFetchingListOptionsSelect } = useQuery({
		queryKey: ['getListOptionsFilters', request.kind,
			request.idDistributor,
			request.idOfficer],
		queryFn: async () => {
			const raw = await getListOptionsFilters(request);
			return formatToSelectOption(raw.data)
		},

		enabled: !!request && triggerQuery,
		initialData: []
	});

	return {
		listOptionsSelect,
		isFetchingListOptionsSelect
	};
}