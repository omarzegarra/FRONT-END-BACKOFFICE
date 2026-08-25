import { useQuery } from '@tanstack/react-query';
import { getVisorResumen } from '../services/order-viewer.service';
import { useOrderViewerParams } from '../store/useOrderViewerParams';

export const useGetVisorResumen = (instrumentType: string) => {
	const broker = useOrderViewerParams((state) => state.urlParams.broker);

	const { data, isFetching: isFetchingVisorResumen } = useQuery({
		queryKey: ['visor-resumen', broker, instrumentType],
		queryFn: async () => {
			const raw = await getVisorResumen(broker, instrumentType || undefined);
			return raw.data;
		},
		refetchInterval: 60 * 1000, // 60 seconds
	});

	return {
		montoNegociadoSoles: data?.montoNegociadoSoles ?? 0,
		montoNegociadoDolares: data?.montoNegociadoDolares ?? 0,
		operacionesEjecutadas: data?.operacionesEjecutadas ?? 0,
		isFetchingVisorResumen,
	};
};
