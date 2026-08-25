import { IOrderViewerSocketMessage, Orders } from '../interfaces/get-order-viewer.interface';
import { resolveCurrencySymbol } from './format-order-viewer.adapter';

/**
 * Traduccion entre el frame del WebSocket y la fila del visor.
 *
 * Regla que gobierna todo el archivo: el frame se serializa con `NON_NULL`, asi que
 * una clave ausente NO significa "vacio", significa "sin novedad". Cada campo se toca
 * unicamente si vino en el frame; si no vino, la columna conserva lo que trajo el REST.
 */

/** Filtros vigentes en la pantalla. Son los mismos que se enviaron a `/stream`. */
export interface OrderViewerFrameFilters {
	tipo: '' | 'compras' | 'ventas';
	broker: '' | 'L' | 'V';
	tipoAccion: '' | 'AC' | 'COUPA';
}

/**
 * El core lista el numero como string y puede traerlo con ceros a la izquierda
 * ('0001234'), mientras que el WS lo manda como number (1234). Sin normalizar, la
 * fila nunca hace match y toda actualizacion terminaria recargando por REST.
 */
export const normalizeOrderNumber = (value: string | number | null | undefined): string => {
	const raw = String(value ?? '').trim();
	if (!raw) return '';

	const withoutPadding = raw.replace(/^0+/, '');
	return withoutPadding || '0';
};

const isFiniteNumber = (value: number | undefined): value is number =>
	typeof value === 'number' && Number.isFinite(value);

const trimmed = (value: string | undefined): string => String(value ?? '').trim();

/**
 * El core lista los importes como texto ('12.50', '1000') y el WS los manda como
 * number (12.5, 1000). Comparados como texto, el mismo valor sale distinto y la fila
 * se reescribe en cada frame: re-render de gratis. Se comparan como numero; el formato
 * guardado da igual porque la celda se re-formatea al pintar.
 */
const isSameNumber = (current: string | undefined, next: number): boolean => {
	const raw = trimmed(current);
	// Sin valor previo no hay nada que comparar: el dato del WS es el primero que llega.
	if (!raw) return false;

	const parsed = Number(raw);
	return Number.isFinite(parsed) && parsed === next;
};

/** Mismo criterio para los textos: el core y FIX difieren en mayusculas y espacios. */
const isSameText = (current: string | undefined, next: string): boolean =>
	trimmed(current).toUpperCase() === next.toUpperCase();

/** `1` compra, `2` venta. Cualquier otra cosa se ignora antes que adivinar el lado. */
const resolveSide = (side: string | undefined): '' | 'C' | 'V' => {
	const value = trimmed(side);

	if (value === '1') return 'C';
	if (value === '2') return 'V';

	return '';
};

/**
 * `orderType` 1 (mercado) es `sice11 = 'M'`; 2 (limite) es `sice11` vacio.
 * `null` = el frame no lo trajo, la columna no se toca. Es distinto de `''`, que si es
 * un valor a escribir.
 */
const resolvePriceType = (orderType: string | undefined): string | null => {
	const value = trimmed(orderType);

	if (value === '1') return 'M';
	if (value === '2') return '';

	return null;
};

/**
 * Descripcion de la columna Mercado a partir del codigo que trae el frame.
 *
 * El WebSocket solo manda el codigo (`market`), pero la celda pinta `mercadoDesc`: sin
 * esta traduccion la columna sale vacia en toda fila que nazca del socket.
 *
 * Codigo desconocido devuelve `''`: la columna no se toca antes que inventar un texto.
 */
const MARKET_DESCRIPTIONS: Record<string, string> = {
	L: 'Lima',
	V: 'Viewtrade',
};

const resolveMarketDescription = (market: string | undefined): string =>
	MARKET_DESCRIPTIONS[trimmed(market).toUpperCase()] ?? '';

/** Lo que el core escribe en la columna Orden cuando la orden es a precio de mercado. */
const MARKET_PRICE_LABEL = 'MERCADO';

/**
 * Si el importe de la columna Orden se puede reescribir con el `price` del frame.
 *
 * Solo las de **precio fijo** (`orderType = 2`) llevan un numero ahi; las de precio de
 * mercado llevan la palabra MERCADO y no hay nada que actualizar.
 *
 * Cuando el frame no trae `orderType` se cae a `sice11`, que es donde la fila guarda lo
 * mismo: `'M'` mercado, vacio precio fijo.
 */
const isFixedPriceOrder = (order: Orders, frame: IOrderViewerSocketMessage): boolean => {
	const priceType = resolvePriceType(frame.orderType);
	if (priceType !== null) return priceType !== 'M';

	return trimmed(order.sice11).toUpperCase() !== 'M';
};

/**
 * Precio tal como se ve en la columna Orden: hasta 3 decimales y sin ceros de relleno,
 * la misma regla con la que el visor normaliza al pintar el string que llega del REST.
 *
 * El separador de miles se copia del valor que ya estaba en el string (`sample`): asi
 * una orden que venia como `1,234.500` no cambia de formato al parchearse.
 */
const formatOperationPrice = (price: number, sample?: string): string =>
	price.toLocaleString('es-PE', {
		minimumFractionDigits: 0,
		maximumFractionDigits: 3,
		useGrouping: sample?.includes(',') ?? false,
	});

/**
 * Cantidad tal como la escribe el core en la columna Orden: entera y con separador de
 * miles (`5,000`, `10,667`).
 *
 * A diferencia del precio, aqui el separador NO se copia del valor anterior: una orden
 * que hoy dice `90` puede pasar a `5,000`, y tomar el formato de una muestra sin
 * separador la dejaria como `5000`.
 */
const formatOperationQuantity = (quantity: number): string =>
	quantity.toLocaleString('es-PE', { maximumFractionDigits: 0, useGrouping: true });

/** `14/08/2026` -> partes de `diaVenc`/`mesVenc`/`anioVenc`. */
const parseExpireTime = (
	expireTime: string | undefined
): { dia: string; mes: string; anio: string } | null => {
	const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(trimmed(expireTime));
	if (!match) return null;

	return { dia: match[1], mes: match[2], anio: match[3] };
};

/**
 * Cabeza de la columna Orden: `C 20 AUNA`. Solo para filas nuevas, donde no hay string
 * del REST que preservar.
 */
const buildOperation = (frame: IOrderViewerSocketMessage): string => {
	const head = [
		resolveSide(frame.side),
		isFiniteNumber(frame.quantity) ? formatOperationQuantity(frame.quantity) : '',
		trimmed(frame.symbol),
	]
		.filter(Boolean)
		.join(' ');

	// Las de precio de mercado no muestran importe: el core escribe la palabra MERCADO.
	const tail =
		resolvePriceType(frame.orderType) === 'M'
			? MARKET_PRICE_LABEL
			: isFiniteNumber(frame.price)
				? [resolveCurrencySymbol(frame.currency), formatOperationPrice(frame.price)]
						.filter(Boolean)
						.join(' ')
				: '';

	if (!tail) return head;

	return head ? `${head} @ ${tail}` : `@ ${tail}`;
};

/**
 * Actualiza la cantidad DENTRO del string que ya armo el REST (`C 90 FERREYC1 @ S/ 4.650`).
 *
 * Anclado al PRINCIPIO -al reves que el precio-: la cantidad es el primer numero del
 * string, justo detras de la `C`/`V`. Es un ancla segura porque los nemonicos empiezan
 * por letra (`FERREYC1`, `BVN`, `AUNA`), asi que no hay con que confundirla.
 *
 * Se reemplaza solo ese numero; el resto del string queda intacto, incluido el doble
 * espacio que el core deja antes de `@ MERCADO`.
 *
 * A diferencia del precio no lleva guarda por tipo de orden: la cantidad esta tanto en
 * las de precio fijo como en las de mercado.
 *
 * Devuelve `null` si el string no tiene la forma esperada o si la cantidad no cambia:
 * antes que escribir algo raro en la celda, se deja el valor del REST.
 */
const patchOperationQuantity = (
	operation: string | undefined,
	quantity: number
): string | null => {
	const raw = String(operation ?? '');
	if (!raw.trim()) return null;

	const match = /^(\s*[CV]\s+)([\d][\d,]*)/.exec(raw);
	if (!match) return null;

	const [, head, currentQuantity] = match;
	const nextQuantity = formatOperationQuantity(quantity);

	if (nextQuantity === currentQuantity) return null;

	return `${head}${nextQuantity}${raw.slice(head.length + currentQuantity.length)}`;
};

/**
 * Actualiza el precio DENTRO del string que ya armo el REST (`C 20 AUNA @ $ 5.050`).
 *
 * Se reemplaza solo el numero final -y el simbolo de moneda, si el frame lo trae-,
 * conservando intacto todo lo demas. Rearmar el string entero desde el frame no es
 * opcion: la cantidad y el nemonico salen del REST con su propio formato, y ademas hay
 * columnas del display que el evento no transporta.
 *
 * Devuelve `null` si el string no tiene la forma esperada: antes que escribir algo
 * raro en la celda, se deja el valor del REST.
 */
const patchOperationPrice = (
	operation: string | undefined,
	price: number,
	currency: string | undefined
): string | null => {
	const raw = String(operation ?? '');
	if (!raw.trim()) return null;

	// Anclado al final: el numero es lo ultimo del string y el simbolo, lo que queda
	// entre la arroba y ese numero (`$`, `S/.`, o nada).
	const match = /(@\s*)([^\s\d]*)(\s*)([\d][\d.,]*)\s*$/.exec(raw);
	if (!match) return null;

	const [, at, currentSymbol, spacing, currentPrice] = match;

	// Solo se pisa el simbolo si el frame trajo moneda; si no, se respeta el del REST.
	const nextSymbol = trimmed(currency) ? resolveCurrencySymbol(currency) : currentSymbol;
	const nextPrice = formatOperationPrice(price, currentPrice);

	if (nextSymbol === currentSymbol && nextPrice === currentPrice) return null;

	const separator = nextSymbol ? spacing || ' ' : '';

	return `${raw.slice(0, match.index)}${at}${nextSymbol}${separator}${nextPrice}`;
};

/**
 * Delta del frame sobre una fila que YA esta en la grilla.
 *
 * Devuelve solo los campos que cambian de verdad: si nada cambio devuelve `null` y la
 * fila conserva su referencia, que es lo que evita re-renderizar la tabla de gratis.
 *
 * El estado se resuelve con la regla del backend -manda FIX, y si no hay FIX manda el
 * core- y no se toca nada mas del bloque de estados.
 */
export const mapFrameToOrderPatch = (
	order: Orders,
	frame: IOrderViewerSocketMessage
): Partial<Orders> | null => {
	const patch: Partial<Orders> = {};

	const nextStatus = trimmed(frame.statusFixDescription) || trimmed(frame.statusDescription);
	if (nextStatus && !isSameText(order.estadoTradeDesc, nextStatus)) {
		patch.estadoTradeDesc = nextStatus;
	}

	// `cumulativeQuantity`, no `quantity`: la cantidad de la orden va a otra columna.
	if (isFiniteNumber(frame.cumulativeQuantity)) {
		if (!isSameNumber(order.cantidadEjecutada, frame.cumulativeQuantity)) {
			patch.cantidadEjecutada = String(frame.cumulativeQuantity);
		}
	}

	if (isFiniteNumber(frame.quantity) && !isSameNumber(order.cantTitulosVender, frame.quantity)) {
		patch.cantTitulosVender = String(frame.quantity);
	}

	// La columna Orden trae cantidad y precio concatenados por el REST. Los dos parches
	// se encadenan sobre el MISMO string: aplicados por separado, el segundo pisaria al
	// primero.
	let nextOperation = String(order.operacion ?? '');

	if (isFiniteNumber(frame.quantity)) {
		const patched = patchOperationQuantity(nextOperation, frame.quantity);
		if (patched !== null) nextOperation = patched;
	}

	// `price` es el precio promedio: el mismo dato que el `/stream` publica en `vmax11`,
	// que es de donde lo lee la columna. `precioPromedio` se mantiene en sincronia por
	// si alguna fila vieja lo usa de respaldo.
	if (isFiniteNumber(frame.price)) {
		if (!isSameNumber(order.precioPromedio, frame.price)) {
			patch.precioPromedio = String(frame.price);
		}

		if (!isSameNumber(order.vmax11, frame.price)) {
			patch.vmax11 = String(frame.price);
		}
	}

	// Solo en las de precio fijo: las de mercado dicen MERCADO, no un importe.
	if (isFiniteNumber(frame.price) && isFixedPriceOrder(order, frame)) {
		const patched = patchOperationPrice(nextOperation, frame.price, frame.currency);
		if (patched !== null) nextOperation = patched;
	}

	if (nextOperation !== String(order.operacion ?? '')) patch.operacion = nextOperation;

	const currency = trimmed(frame.currency);
	if (currency && !isSameText(order.moneda, currency)) patch.moneda = currency;

	const symbol = trimmed(frame.symbol);
	if (symbol && !isSameText(order.nemonico, symbol)) patch.nemonico = symbol;

	const market = trimmed(frame.market);
	if (market && !isSameText(order.mercado, market)) patch.mercado = market;

	const marketDescription = resolveMarketDescription(frame.market);
	if (marketDescription && !isSameText(order.mercadoDesc, marketDescription))
		patch.mercadoDesc = marketDescription;

	const side = resolveSide(frame.side);
	if (side && !isSameText(order.tipoOrden, side)) patch.tipoOrden = side;

	const priceType = resolvePriceType(frame.orderType);
	if (priceType !== null && !isSameText(order.sice11, priceType)) patch.sice11 = priceType;

	// El backend ya lo emite en hora local (`2026-08-15T04:59:59Z` -> `14/08/2026`), asi
	// que aqui solo se parte en las tres columnas que la celda concatena. Sin conversion.
	const expire = parseExpireTime(frame.expireTime);
	if (expire) {
		if (order.diaVenc !== expire.dia) patch.diaVenc = expire.dia;
		if (order.mesVenc !== expire.mes) patch.mesVenc = expire.mes;
		if (order.anioVenc !== expire.anio) patch.anioVenc = expire.anio;
	}

	return Object.keys(patch).length > 0 ? patch : null;
};

/**
 * Fila nueva a partir del frame. Entra a la grilla de inmediato, marcada como
 * incompleta: las columnas que solo trae el REST (cliente, funcionario, emision,
 * observacion, codigo de bolsa...) llegan con la recarga diferida.
 *
 * `tipoInstrumento` se fija en 'AC' porque el topico solo transporta acciones.
 */
export const buildOrderFromFrame = (frame: IOrderViewerSocketMessage): Orders => {
	const expire = parseExpireTime(frame.expireTime);
	const price = isFiniteNumber(frame.price) ? String(frame.price) : '';

	return {
		numeroOrden: String(frame.orderNumber),
		numeroLinea: '',
		codigoResultado: '',

		diaEmi: '',
		mesEmi: '',
		anioEmi: '',
		horaEmi: '',

		diaVenc: expire?.dia ?? '',
		mesVenc: expire?.mes ?? '',
		anioVenc: expire?.anio ?? '',

		tipoOrden: resolveSide(frame.side),
		nemonico: trimmed(frame.symbol),
		cantTitulosVender: isFiniteNumber(frame.quantity) ? String(frame.quantity) : '',
		cantTitulosAtend: '',

		tope11: '',
		sice11: resolvePriceType(frame.orderType) ?? '',
		operacion: buildOperation(frame),
		vmax11: price,

		mercado: trimmed(frame.market),
		mercadoDesc: resolveMarketDescription(frame.market),
		usuario: '',

		cofi01: '',
		dofc17: '',

		funcionario: '',
		codCliente: '',
		nombreCliente: '',

		csol93: '',
		observacion: '',
		ctit93: '',
		sice93: '',
		vmax93: '',
		hope93: '',

		estadoTrade: '',
		estadoTradeDesc: trimmed(frame.statusFixDescription) || trimmed(frame.statusDescription),
		cantidadEjecutada: isFiniteNumber(frame.cumulativeQuantity)
			? String(frame.cumulativeQuantity)
			: '',
		registrarVisor: '',
		precioPromedio: price,
		moneda: trimmed(frame.currency),
		tipoInstrumento: 'AC',

		isIncomplete: true,
	};
};

/**
 * De que lado del filtro de broker cae la orden.
 *
 * Manda `country`, que en este topico solo toma dos valores: `PER` -> broker Peru
 * (Nacional) y `USA` -> broker Extranjero. `market` queda de respaldo por si un frame
 * llegara sin pais.
 *
 * `true` nacional, `false` extranjero, `null` si el frame no alcanza para decidirlo.
 */
const resolveIsNational = (frame: IOrderViewerSocketMessage): boolean | null => {
	const country = trimmed(frame.country).toUpperCase();
	if (country) return country === 'PER';

	const market = trimmed(frame.market).toUpperCase();
	if (market) return market === 'L';

	return null;
};

/**
 * El WebSocket difunde todo sin filtrar, asi que la regla vive aca y **tiene que ser la
 * misma** que se le pidio a `/stream`: si no, entrarian a la grilla filas que el filtro
 * excluye.
 *
 * Se consulta solo para decidir si una orden desconocida se inserta. Una fila que ya
 * esta en la grilla se parchea siempre: paso el filtro del backend cuando entro.
 */
export const matchesActiveFilters = (
	frame: IOrderViewerSocketMessage,
	filters: OrderViewerFrameFilters
): boolean => {
	const side = trimmed(frame.side);

	if (filters.tipo === 'compras' && side !== '1') return false;
	if (filters.tipo === 'ventas' && side !== '2') return false;

	if (filters.broker) {
		const isNational = resolveIsNational(frame);

		// Sin `country` ni `market` no hay como saber de que lado cae: no se inserta.
		if (isNational === null) return false;
		if (filters.broker === 'L' && !isNational) return false;
		if (filters.broker !== 'L' && isNational) return false;
	}

	return true;
};

/**
 * El topico solo transporta ordenes AC. Con el filtro en COUPA el canal se silencia
 * entero: no es solo que no vaya a llegar nada, es que un frame de acciones no debe
 * tocar una grilla filtrada por cuotas de participacion.
 */
export const isRealtimeEnabled = (tipoAccion: OrderViewerFrameFilters['tipoAccion']): boolean =>
	tipoAccion !== 'COUPA';
