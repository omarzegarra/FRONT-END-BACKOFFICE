import { useQuery } from "@tanstack/react-query";
import { getMiembrosCDVporFondo } from "../service/setup-asamblea.service";
import { formatListMiembrosCdvAdapter } from "../adapter/setup-asambleas.adapter";

export const useGetMiembrosCdv = (codFon: number) => {
    
	const { data: listMiembrosCdv, isFetching: isFetchingListMiembrosCdv } = useQuery({
		queryKey: ['getMiembrosCdv', codFon ],
		queryFn: async () => {
			const raw = await getMiembrosCDVporFondo(codFon);
			return formatListMiembrosCdvAdapter(raw.data);
		},
		enabled: !!codFon,
		initialData: []
	});

	return {
		listMiembrosCdv,
		isFetchingListMiembrosCdv
	};
}