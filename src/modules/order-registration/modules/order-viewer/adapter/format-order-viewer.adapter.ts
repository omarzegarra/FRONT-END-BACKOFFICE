import { Orders, OrdersFormat } from "../interfaces/get-order-viewer.interface";

const normalizeTradeStatusLabel = (status: string): string => {
	const value = (status ?? '').trim().toUpperCase();

	if (['PENDIENTE INGRESADA', 'PENDIENTE', '0'].includes(value)) return 'Pendiente ingresada';
	if (['INGRESADA', '1'].includes(value)) return 'Ingresada';
	if (['EJECUTADA', 'EJECUTADO', 'FI', 'FILL', 'FILLED', '2', '3', '5', '8'].includes(value)) return 'Ejecutada';
	if (['PARCIALMENTE EJECUTADA', 'PARCIALMENTE EJECUTADO', 'PARCIAL', 'PA'].includes(value)) return 'Parcial';
	if (['ANULADA', 'ANULADO', 'AN', 'CANCEL', 'CANCELED', '4'].includes(value)) return 'Anulada';
	if (['RECHAZADA', 'RECHAZADO', '6', '7'].includes(value)) return 'Rechazada';

	return 'Pendiente ingresada';
};

const fallbackTradeStatusFromCode = (estadoTrade: string): string => {
	return normalizeTradeStatusLabel(estadoTrade);
};

/**
 * Simbolo con el que se muestra el precio. Se resuelve desde el codigo de moneda, que
 * llega tanto en la fila del REST (`moneda`) como en el frame del WS (`currency`).
 * Ante un codigo desconocido se devuelve tal cual: antes mostrar el codigo que inventar
 * un simbolo que no corresponde.
 */
export const resolveCurrencySymbol = (currency: string | undefined): string => {
	const value = String(currency ?? '').trim().toUpperCase();
	if (!value) return '';

	if (['USD', 'US$', '$', 'D', 'DOLARES', 'DÓLARES'].includes(value)) return '$';
	if (['PEN', 'S/', 'S/.', 'N', 'SOL', 'SOLES'].includes(value)) return 'S/.';

	return value;
};

/**
 * Quita los ceros de relleno del importe que el core concatena en la columna Orden.
 *
 * El core lo escribe siempre con 3 decimales (`@ S/ 4.210`, `@ S/ 145.000`) y a veces
 * sin cero inicial (`@ S/ .140`). Se conservan los decimales que llevan valor -hasta
 * los 3 que puede traer- y se sueltan los que solo son relleno: `4.210` se ve `4.21`,
 * `145.000` se ve `145` y `188.705` se ve entero. Se normaliza **al pintar** para que
 * la fila se vea igual venga del REST o del WebSocket sin tener que reescribir el campo
 * en cada camino.
 *
 * Si el string no termina en un importe -las de precio de mercado dicen MERCADO- se
 * devuelve tal cual: antes dejar lo del core que escribir algo raro en la celda.
 */
const formatOperationDecimals = (operation: string | undefined): string => {
	const raw = String(operation ?? '');

	// El importe es lo ultimo del string; el simbolo, lo que queda entre la arroba y el.
	// El numero admite punto inicial porque el core omite el cero de los menores a uno.
	const match = /(@\s*)([^\s\d]*)(\s*)(\.?\d[\d.,]*)\s*$/.exec(raw);
	if (!match) return raw;

	const [, at, symbol, spacing, price] = match;

	// Coma para los miles, punto para los decimales.
	const value = Number(price.replace(/,/g, ''));
	if (!Number.isFinite(value)) return raw;

	const formatted = value.toLocaleString('es-PE', {
		minimumFractionDigits: 0,
		maximumFractionDigits: 3,
		useGrouping: price.includes(','),
	});

	if (formatted === price) return raw;

	return `${raw.slice(0, match.index)}${at}${symbol}${spacing}${formatted}`;
};

/**
 * Une las tres columnas de fecha, y solo si estan las tres.
 *
 * Una fila recien llegada por WebSocket puede no tener emision -esa columna no viaja en
 * el evento-, y concatenar sin mirar dejaba un `//` o un `// | ` en la celda.
 */
const joinDateParts = (day: string, month: string, year: string): string => {
	const parts = [day, month, year].map((part) => String(part ?? '').trim());

	return parts.every(Boolean) ? parts.join('/') : '';
};

/**
 * Precio promedio de la orden: `vmax11`, que es el campo donde lo pone el `/stream` y
 * el mismo valor que el WebSocket manda como `price`.
 *
 * Los otros dos quedan como respaldo por si alguna fila no trae `vmax11`; se salta el
 * campo vacio, no solo el nulo, porque el core devuelve `''` cuando no tiene dato.
 */
const resolveAveragePrice = (order: Orders): string => {
	const candidates = [order.vmax11, order.precioPromedio, order.vmax93];

	return candidates.map((value) => String(value ?? '').trim()).find(Boolean) ?? '';
};

export const formatOrderViewerAdapter = (data: Orders[], side: 'C' | 'V'): OrdersFormat[] => {
	return data.map(order => {
		const resolvedTradeStatus = (order.estadoTradeDesc ?? '').trim()
			? normalizeTradeStatusLabel(order.estadoTradeDesc)
			: fallbackTradeStatusFromCode(order.estadoTrade);

		const emissionDate = joinDateParts(order.diaEmi, order.mesEmi, order.anioEmi);
		const emissionTime = String(order.horaEmi ?? '').trim();

		return {
			orderNumber: order.numeroOrden,
			lineNumber: order.numeroLinea,
			resultCode: order.codigoResultado,
		
			emissionDate,
			emissionTime,

			expirationDate: joinDateParts(order.diaVenc, order.mesVenc, order.anioVenc),

			orderType: order.tipoOrden,
			tickerSymbol: order.nemonico,
			sharesToSell: order.cantTitulosVender,
			sharesAttended: order.cantTitulosAtend,

			tope11: order.tope11,
			sice11: order.sice11,
			operation: formatOperationDecimals(order.operacion),
			vmax11: order.vmax11,

			market: order.mercado,
			marketDescription: order.mercadoDesc,
			user: order.usuario,

			cofi01: order.cofi01,
			dofc17: order.dofc17,

			employee: order.funcionario,
			clientCode: order.codCliente,
			clientName: order.nombreCliente,

			csol93: order.csol93,
			notes: order.observacion,
			ctit93: order.ctit93,
			sice93: order.sice93,
			vmax93: order.vmax93,
			hope93: order.hope93,

			tradeStatus: resolvedTradeStatus,
			tradeStatusDescription: order.estadoTradeDesc,
			executedQuantity: order.cantidadEjecutada ?? '',
			registerViewer: order.registrarVisor,
			// El precio promedio del `/stream` vive en `vmax11` -es el mismo valor que el
			// topico manda como `price`-. `precioPromedio` y `vmax93` quedan de respaldo por
			// si una fila vieja no trae `vmax11`.
			averagePrice: resolveAveragePrice(order),
			currency: order.moneda ?? '',
			instrumentTypeCode: order.tipoInstrumento ?? '',

			side,
			isIncomplete: order.isIncomplete ?? false,
		};
	});
};