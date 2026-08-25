import { useQuery } from "@tanstack/react-query";
import { getQuorumBase } from "../service/setup-asamblea.service";
import { formatQuorumBaseToObject } from "../adapter/setup-asambleas.adapter";


export const useGetQuorumBase = () => {
    
	const { data: listQuorumBase, isFetching: isFetchingListQuorumBase } = useQuery({
		queryKey: ['getQuorumBase' ],
		queryFn: async () => {
			const raw = await getQuorumBase();
			return formatQuorumBaseToObject(raw.data);
		},
		enabled: true,
		initialData: []
	});

	return {
		listQuorumBase,
		isFetchingListQuorumBase
	};
}