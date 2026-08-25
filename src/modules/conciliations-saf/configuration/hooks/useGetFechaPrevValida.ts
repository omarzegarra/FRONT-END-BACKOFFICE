import { useQuery } from "@tanstack/react-query";
import { getFechaPrevValida } from "../services/concilconfig.service";
import { formatToPrevValidDate } from "../adapter/concil-config-adapter";

interface Props {
    fechaConciliacion: string;
}

export const useGetFechaPrevValida = ({fechaConciliacion}: Props) => {

	const { data: fechaPrevValida, isFetching: isFetchingFechaPrevValida } = useQuery({
		queryKey: ['getFechaPrevValida', {fechaConciliacion}],
		queryFn: async () => {
			const raw = await getFechaPrevValida(fechaConciliacion);
			return formatToPrevValidDate(raw.data);
		},
		enabled: !!fechaConciliacion
	});

	return {
		fechaPrevValida,
		isFetchingFechaPrevValida
	};
};