interface Pageable {
	pageNumber: number;
	pageSize: number;
	sort: Sort[];
	offset: number;
	paged: boolean;
	unpaged: boolean;
}

interface Sort {
	property: string;
	direction: string;
}

export interface IGetOrderViewerResponse {
	content: Orders[];
	pageable: Pageable;
	last: boolean;
	totalPages: number;
	totalElements: number;
	size: number;
	number: number;
	sort: Sort[];
	first: boolean;
	numberOfElements: number;
	empty: boolean;
}

export interface Orders {
	numeroOrden: string;
	numeroLinea: string;
	codigoResultado: string;
	diaEmi: string;
	mesEmi: string;
	anioEmi: string;
	horaEmi: string;
	diaVenc: string;
	mesVenc: string;
	anioVenc: string;
	tipoOrden: string;
	nemonico: string;
	cantTitulosVender: string;
	cantTitulosAtend: string;
	tope11: string;
	sice11: string;
	operacion: string;
	vmax11: string;
	mercado: string;
	mercadoDesc: string;
	usuario: string;
	cofi01: string;
	dofc17: string;
	funcionario: string;
	codCliente: string;
	nombreCliente: string;
	csol93: string;
	observacion: string;
	ctit93: string;
	sice93: string;
	vmax93: string;
	hope93: string;
	estadoTrade: string;
	estadoTradeDesc: string;
	cantidadEjecutada: string;
	registrarVisor: string;
	precioPromedio?: string;
	moneda?: string;
	tipoInstrumento?: string;
	/**
	 * Fila insertada por el WebSocket que todavia no paso por REST: solo tiene las
	 * columnas que viajan en el frame. Se limpia sola cuando la recarga diferida la
	 * reemplaza por la version completa.
	 */
	isIncomplete?: boolean;
}

export interface OrdersFormat {
	orderNumber: string;
	lineNumber: string;
	resultCode: string;
	/** Solo la fecha (`dd/MM/yyyy`): la celda la muestra sobre la hora, en dos lineas. */
	emissionDate: string;
	emissionTime: string;
	expirationDate: string;
	orderType: string;
	tickerSymbol: string;
	sharesToSell: string;
	sharesAttended: string;

	tope11: string;
	sice11: string;
	operation: string;
	vmax11: string;

	market: string;
	marketDescription: string;
	user: string;

	cofi01: string;
	dofc17: string;

	employee: string;
	clientCode: string;
	clientName: string;

	csol93: string;
	notes: string;
	ctit93: string;
	sice93: string;
	vmax93: string;
	hope93: string;

	tradeStatus: string;
	tradeStatusDescription: string;
	executedQuantity: string;
	registerViewer: string;
	averagePrice: string;
	currency: string;
	instrumentTypeCode: string;

	/** 'C' (compras) | 'V' (ventas) — de qué endpoint vino la fila, para la tabla unificada. */
	side: 'C' | 'V';

	/** La fila llego por WebSocket y aun le faltan las columnas que solo trae el REST. */
	isIncomplete?: boolean;
}

export interface IOrderViewerMetadata {
	montoNegociadoSoles: number;
	montoNegociadoDolares: number;
	operacionesEjecutadas: number;
	ultimaActualizacion: string;
	cantidadEjecutadaTotal: number;
	totalRegistros: number;
	pagina: number;
	tamanoPagina: number;
}

export interface IOrderViewerStreamResponse {
	metadata: IOrderViewerMetadata;
	content: Orders[];
	pageable: Pageable;
	totalElements: number;
	totalPages: number;
	size: number;
	number: number;
}

/**
 * Que le paso a la orden. Es lo que decide si basta con parchear el listado en
 * memoria o hay que volver a pedirlo por REST: pertenecer o no a la pagina visible
 * no distingue una orden nueva de una que simplemente esta en otra pagina.
 */
export type OrderViewerSocketAction = 'CREATE' | 'UPDATE' | 'DELETE';

/**
 * Frame del WS `/ordenes/visor/ws`.
 *
 * Se serializa con `NON_NULL`: un campo sin valor **no llega como `null`, se omite la
 * clave**. Por eso todo es opcional salvo `orderNumber`, y la regla de lectura es
 * siempre la misma: *clave ausente = columna que no se toca*. El caso mas frecuente
 * hoy es una orden sin estado FIX, que llega con `statusFixDescription: ''` pero sin
 * la clave `statusFix`.
 *
 * `orderNumber`, `quantity`, `price` y `cumulativeQuantity` llegan como numeros; en la
 * grilla las mismas columnas son strings.
 */
export interface IOrderViewerSocketMessage {
	orderNumber: number;
	action?: OrderViewerSocketAction;
	status?: string;
	statusDescription?: string;
	statusFix?: string;
	statusFixDescription?: string;
	quantity?: number;
	price?: number;
	/** `1` compra, `2` venta (convencion FIX). Insumo del filtro de tipo de operacion. */
	side?: string;
	symbol?: string;
	/**
	 * `L` Lima (nacional) o `V` Viewtrade (extranjero). Alimenta la columna Mercado y es
	 * el respaldo de `country` para el filtro de broker.
	 */
	market?: string;
	/**
	 * `PER` (broker Peru) o `USA` (broker Extranjero): son los dos unicos valores que
	 * emite el topico. No existe en la grilla, se usa solo para el filtro del front.
	 */
	country?: string;
	currency?: string;
	/** `1` mercado, `2` limite. */
	orderType?: string;
	/** Vencimiento **ya convertido a hora local** y en `dd/MM/yyyy`. No reconvertir. */
	expireTime?: string;
	cumulativeQuantity?: number;
}

export interface IVisorResumenMontos {
	montoNegociadoSoles: number;
	montoNegociadoDolares: number;
	operacionesEjecutadas: number;
}