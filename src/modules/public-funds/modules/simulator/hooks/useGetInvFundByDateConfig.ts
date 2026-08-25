import { useQuery } from "@tanstack/react-query";
import { getInvFundByDateConfig } from "../services/simulator.service";

export const useGetInvFundByDateConfig = (fundCode: String, invDate: String) => {

	const { data: fundConfigByDate, isFetching: isFetchingFundByDateConfig } = useQuery({
		queryKey: ['saf-simulator-fundbydate', fundCode, invDate ],
		queryFn: async () => {
			const raw = await getInvFundByDateConfig(fundCode, invDate);

			return raw.data;
		},
		//initialData: new Object,
		enabled: !!fundCode && !!invDate
	});

	return {
		fundConfigByDate,
		isFetchingFundByDateConfig
	};
};