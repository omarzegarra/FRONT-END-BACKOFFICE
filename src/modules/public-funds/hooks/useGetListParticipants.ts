import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@global/store/auth/useAuthStore";
import { getListParticipants } from "../modules/subscription/services/subscription.service";
import { formatListParticipantsAdapter } from "../adapter/public-fund-adapter";

export const useGetListParticipants = (search: string) => {
	const userCode = useAuthStore((state) => state.code);

	const { data: participantsList, isFetching: isFetchingParticipants } = useQuery({
		queryKey: ['saf-participants-list', { search, userCode }],
		queryFn: async () => {
			const raw = await getListParticipants({
				search: search,
				codUsu: userCode,
			});

			return formatListParticipantsAdapter(raw.data);
		},
		initialData: [],
		enabled: !!userCode
	});

	return {
		participantsList,
		isFetchingParticipants
	};
};
