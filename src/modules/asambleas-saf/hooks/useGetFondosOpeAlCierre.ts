import { useQuery } from "@tanstack/react-query";
import { getFondosOpeAlCierre } from "modules/asambleas-saf/service/asambleas-saf.service";
import { formatListFondosAdapter } from "../adapter/asambleas-saf.adapter";

export const useGetFondosOpeAlCierre = (anio: number) => {
    
	const { data: listFondosOpe, isFetching: isFetchingListFondos, refetch } = useQuery({
		queryKey: ['getFondosOpeCierre', anio ],
		queryFn: async () => {
			const raw = await getFondosOpeAlCierre(anio);
			return formatListFondosAdapter(raw.data);
		},
		enabled: !!anio,
		initialData: []
	});

	return {
		listFondosOpe,
		isFetchingListFondos,
		refetch
	};
}