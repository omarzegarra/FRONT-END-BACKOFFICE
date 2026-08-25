import { useEffect, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useQueryParamsOrdersStore } from '../store/useQueryParamsOrdersStore';
import { buscarOrdenesV1 } from '../services/register-order.service';
import {
	buildBuscarOrdenesRequest,
	filterOrdersClientSide,
	formatOrdenResumenV1Adapter,
} from '../adapter/format-order-list-v1';

export const useGetListOrdersTotal = () => {
	const urlParams = useQueryParamsOrdersStore((state) => state.urlParams);
	const bodyRequest = useQueryParamsOrdersStore((state) => state.bodyRequest);
	const setUrlParams = useQueryParamsOrdersStore((state) => state.setUrlParams);
	const sseOrders = useQueryParamsOrdersStore((state) => state.sseOrders);
	const pruneSseOrders = useQueryParamsOrdersStore((state) => state.pruneSseOrders);

	// isLoading (no isFetching): solo true en la carga inicial real, sin dato en cache todavía —
	// un refetch de fondo (invalidate por edición/anulación, o el fallback de useOrderSSE.ts
	// cuando no hay fila que parchear) no debe blanquear la tabla completa mientras ya hay datos.
	const { data, isLoading: isFetchingDataTable } = useQuery({
		queryKey: ['getListOrdersTotal', { urlParams, bodyRequest }],
		queryFn: async () => {
			const response = await buscarOrdenesV1(buildBuscarOrdenesRequest(bodyRequest));
			const filtered = filterOrdersClientSide(response.data?.content ?? [], bodyRequest);

			const { page, size } = urlParams;
			const start = (page - 1) * size;
			const pageRows = filtered.slice(start, start + size);

			return {
				dataTable: pageRows.map((row) => formatOrdenResumenV1Adapter(row)),
				totalElements: filtered.length,
				totalPages: Math.max(1, Math.ceil(filtered.length / size)),
			};
		},
	});

	const realRows = data?.dataTable ?? [];

	// Reconciliación de filas optimistas (ver useModalManageOrder.ts): apenas la fila real con el
	// mismo orderNumber aparece en la respuesta de la API, se descarta la optimista del store — sin
	// importar si la orden terminó ejecutada, rechazada o cualquier otro estado, el criterio es el
	// mismo: gana siempre el dato real de la API.
	useEffect(() => {
		if (sseOrders.length === 0) return;
		const resolved = sseOrders
			.filter((pending) => realRows.some((real) => real.orderNumber === pending.orderNumber))
			.map((pending) => pending.orderNumber);
		if (resolved.length > 0) {
			pruneSseOrders(resolved);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [realRows]);

	// Las filas optimistas no existen en la BD todavía, así que no tiene sentido mostrarlas fuera de
	// la primera página (no son parte de ningún conteo/paginación real).
	const pendingRows = urlParams.page === 1
		? sseOrders.filter((pending) => !realRows.some((real) => real.orderNumber === pending.orderNumber))
		: [];

	// Buena práctica defensiva (2026-08-19): pendingRows ya excluye lo que matchea en realRows,
	// así que esto no debería tener nada que deduplicar hoy — pero garantiza que la tabla nunca
	// pueda mostrar dos filas con el mismo orderNumber, sin depender de que esa exclusión gane
	// alguna carrera de timing futura (ej. si alguien reintroduce un invalidate inmediato al crear).
	const dataTable = useMemo(() => {
		const seen = new Set<string>();
		return [...pendingRows, ...realRows].filter((row) => {
			if (seen.has(row.orderNumber)) return false;
			seen.add(row.orderNumber);
			return true;
		});
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [pendingRows, realRows]);

	return {
		totalElements: data?.totalElements ?? 0,
		totalPages: data?.totalPages ?? 0,
		setUrlParams,
		urlParams,
		dataTable,
		isFetchingDataTable,
	};
};
