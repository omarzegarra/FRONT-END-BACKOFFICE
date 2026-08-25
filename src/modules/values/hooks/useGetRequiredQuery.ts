import { useQuery } from "@tanstack/react-query";
import { getRequired } from "../services/custody.service";
import { formatGetRequiredAdapter } from "../modules/custody/adapter/format-select-custody.adapter";


interface IUseGetRequeredQuery {
	searchRequired: string;
	company: string;
}

export const useGetRequiredQuery = ({ company, searchRequired }: IUseGetRequeredQuery) => {
	const { data: dataRequired = [], isFetching: isFetchingRequired, ...rest } = useQuery({
		queryKey: ["getRequired", { searchRequired }],
		queryFn: async () => {
			if (company === "" || !searchRequired) return [];
			const response = await getRequired(searchRequired);
			return formatGetRequiredAdapter(response.data);
		},
	});

	return {
		dataRequired,
		isFetchingRequired,
		...rest
	};

};
