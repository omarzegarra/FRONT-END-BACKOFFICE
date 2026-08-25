import { useQuery } from "@tanstack/react-query";
import { formatListParticipantsAdapter } from "modules/mutual-funds/adapter/mutual-funds.adapter";
import { getFMListParticipants } from "../services/calculator.service";

export const useGetFMParticipants = (fundCode: string = '', search: string = '', fetchOnMount: boolean = false, codUsu: string = '') => {
	const { data, isFetching: isFetchingParticipants } = useQuery({
		queryKey: ['saf-fm-participants', { fundCode, search, codUsu }],
		queryFn: async () => {
			const raw = await getFMListParticipants({
				search: search || null,
				codUsu: codUsu || '',
				codigoFondo: fundCode || undefined,
			});
			const participants = formatListParticipantsAdapter(raw.data ?? []);
			return { participants };
		},
		initialData: { participants: [] },
		enabled: fetchOnMount || !!search || !!fundCode,
	});

	return {
		participantsList: data.participants,
		isFetchingParticipants,
	};
};
