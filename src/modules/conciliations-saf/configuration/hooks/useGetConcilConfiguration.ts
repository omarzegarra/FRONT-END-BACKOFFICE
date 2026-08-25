import { useQuery } from "@tanstack/react-query";
import { getConcilConfig } from "../services/concilconfig.service";

export const useGetConcilConfiguration = () => {

	const { data: concilConfigInfo, isFetching: isFetchingConcilConfigInfo } = useQuery({
		queryKey: ['saf-concil-getconfig'],
		queryFn: async () => {
			const raw = await getConcilConfig();

			return raw.data;
		},
		enabled: true
	});

	return {
		concilConfigInfo,
		isFetchingConcilConfigInfo
	};
};