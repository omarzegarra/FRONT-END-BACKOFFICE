import { useQuery } from "@tanstack/react-query";
import { getListProcessProfiling } from "../services/profiling.service";
import { formatProfilingAdapter } from "../adapters/format-profiling.adapter";
import { IProfilingFormat } from "../interfaces/profiling.interface";

interface Props {
	handleChangeDataTable: (data: IProfilingFormat[]) => void;
}

export const useGetListProfilings = ({ handleChangeDataTable }: Props) => {
	const { data: listProfilings, isFetching: isFetchingListProfilings } = useQuery({
		queryKey: ['list-profilings'],
		queryFn: async () => {
			const raw = await getListProcessProfiling();
			const formatedData = formatProfilingAdapter(raw);
			handleChangeDataTable(formatedData);
			return formatedData;
		},
		initialData: []
	});

	return {
		listProfilings,
		isFetchingListProfilings
	};
};
