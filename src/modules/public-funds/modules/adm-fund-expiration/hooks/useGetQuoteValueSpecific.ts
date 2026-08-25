import { useQuery } from "@tanstack/react-query";
import { getQuoteValue } from "../services/fund-expiration.service";

export const useGetQuoteValueSpecific = (investmentDate: string, fundCode: number) => {
    
	const { data: quoteValue, isFetching: isFetchingQuoteValue } = useQuery({
		queryKey: ['getQuoteValue', investmentDate, fundCode],
		queryFn: async () => {
			const raw = await getQuoteValue(investmentDate, fundCode);

			return raw.data;
		},
		enabled: !!investmentDate && !!fundCode,
		initialData: 0
	});

	return {
		quoteValue,
		isFetchingQuoteValue
	};
}