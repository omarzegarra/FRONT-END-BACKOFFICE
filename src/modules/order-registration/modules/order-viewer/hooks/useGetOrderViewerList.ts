import { useEffect, useMemo, useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useOrderViewerParams } from '../store/useOrderViewerParams';
import { formatOrderViewerAdapter } from '../adapter/format-order-viewer.adapter';
import { getOrderViewerSnapshot } from '../services/order-viewer.service';
import { IOrderViewerMetadata } from '../interfaces/get-order-viewer.interface';

// Tope de seguridad para la opcion "Todo": la tabla no esta virtualizada.
const MAX_ALL_PAGE_SIZE = 1000;

const EMPTY_METADATA: IOrderViewerMetadata = {
	montoNegociadoSoles: 0,
	montoNegociadoDolares: 0,
	operacionesEjecutadas: 0,
	ultimaActualizacion: '',
	cantidadEjecutadaTotal: 0,
	totalRegistros: 0,
	pagina: 0,
	tamanoPagina: 0,
};

export const useGetOrderViewerList = () => {
	const queryClient = useQueryClient();
	const urlParams = useOrderViewerParams((state) => state.urlParams);
	const setUrlParams = useOrderViewerParams((state) => state.setUrlParams);

	// El total solo se conoce despues de la primera respuesta, por eso se guarda
	// aparte: es lo que se envia como `size` cuando el usuario elige "Todo".
	const [knownTotalElements, setKnownTotalElements] = useState(0);

	const allPageSize =
		knownTotalElements > 0 ? Math.min(knownTotalElements, MAX_ALL_PAGE_SIZE) : urlParams.size;
	const requestSize = urlParams.showAll ? allPageSize : urlParams.size;
	const requestPage = Math.max(urlParams.page - 1, 0);

	// `isLoading` y no `isFetching`: el segundo se enciende tambien en los refetch en
	// segundo plano (los que dispara el socket), y eso reemplazaba la tabla ya cargada
	// por un skeleton. Con `isLoading` el esqueleto sale solo cuando no hay nada que
	// mostrar todavia: primera carga, cambio de pagina o cambio de filtro.
	const {
		data: streamData,
		isLoading: isLoadingOrderViewer,
		error,
		isError,
		isSuccess,
	} = useQuery({
		queryKey: ['order-viewer-list', { ...urlParams, size: requestSize }],
		queryFn: () =>
			getOrderViewerSnapshot({
				page: requestPage,
				size: requestSize,
				tipo: urlParams.tipo,
				tipoAccion: urlParams.tipoAccion,
				broker: urlParams.broker,
			}),
	});

	const totalElementsOrderViewer =
		streamData?.totalElements ?? streamData?.metadata?.totalRegistros ?? 0;

	useEffect(() => {
		if (!streamData) return;
		setKnownTotalElements((prev) =>
			prev === totalElementsOrderViewer ? prev : totalElementsOrderViewer
		);
	}, [streamData, totalElementsOrderViewer]);

	useEffect(() => {
		const handleRefresh = () => {
			queryClient.invalidateQueries({ queryKey: ['order-viewer-list'] });
		};

		window.addEventListener('order-viewer:refresh', handleRefresh);
		return () => window.removeEventListener('order-viewer:refresh', handleRefresh);
	}, [queryClient]);

	const filteredList = useMemo(() => {
		const content = streamData?.content ?? [];
		return content.map((item) => formatOrderViewerAdapter([item], item.tipoOrden === 'V' ? 'V' : 'C')[0]);
	}, [streamData]);

	const totalPagesOrderViewer = urlParams.showAll
		? Math.max(1, Math.ceil(totalElementsOrderViewer / Math.max(requestSize, 1)))
		: streamData?.totalPages && streamData.totalPages > 0
			? streamData.totalPages
			: Math.max(
				1,
				Math.ceil(
					(streamData?.metadata?.totalRegistros ?? 0) /
					Math.max(streamData?.metadata?.tamanoPagina ?? urlParams.size, 1)
				)
			);

	return {
		orderViewerList: filteredList,
		totalElementsOrderViewer,
		totalPagesOrderViewer,
		showAll: urlParams.showAll,
		maxAllPageSize: MAX_ALL_PAGE_SIZE,
		isLoadingOrderViewer,
		// Le dice al socket cuando la grilla de la pagina actual esta pintada: hasta
		// entonces los frames se acumulan en vez de aplicarse. Al cambiar de pagina o de
		// filtro cambia el queryKey y vuelve a false, que es lo que reinicia la secuencia.
		isListReady: isSuccess,
		setUrlParams,
		urlParams,
		lastUpdated: streamData?.metadata?.ultimaActualizacion ?? '',
		executedQuantityTotal: streamData?.metadata?.cantidadEjecutadaTotal ?? 0,
		metadata: streamData?.metadata ?? EMPTY_METADATA,
		streamError: isError ? ((error as { message?: string })?.message ?? 'No se pudo actualizar el visor de órdenes') : null,
	};
};
