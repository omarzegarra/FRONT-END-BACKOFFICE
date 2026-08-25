import { useQuery } from "@tanstack/react-query";
import { validateClientQuote } from "../services/simulator.service";
import { toast } from "react-toastify";

export const useGetValidateClientQuote = (fundCode: String, clientCode: String) => {

	const { data: clientHasInvestment, isFetching: isFetchingClientValidate, refetch: refetchClientValidate } = useQuery({
		queryKey: ['saf-simulator-client-val', fundCode, clientCode ],
		queryFn: async () => {
			const raw = await validateClientQuote(fundCode, clientCode);

			return raw.data;
		},
		//initialData: new Object,
		enabled: !!fundCode && !!clientCode
	});

	return {
		clientHasInvestment,
		isFetchingClientValidate,
		refetchClientValidate
	};
};