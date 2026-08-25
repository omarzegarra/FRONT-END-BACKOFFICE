import { IBuscarOrdenesRequest, IOrdenResumenV1 } from "../interfaces/register-orders.interface";
import { FilterRegisterOrdersSchema } from "../schema/filter-register-orders.schema";
import { IOrderApprovalFormat } from "modules/order-registration/interface/approval.interface";
import { formatDateDDMMYYYY } from "@global/utils/formatDate";

// NUAM se conserva junto a LIMA por si alguna orden histórica todavía trae ese valor en
// `raw.broker` (dato de la orden, no viene del catálogo de filtros) — ver nota abajo.
export const BROKER_TO_MARKET_V1: Record<string, string> = {
	LIMA: 'PER',
	NUAM: 'PER',
	VIEWTRADE: 'USA',
	CANACCORD: 'USA',
};

// Códigos de letra de /ordenes/catalogos/brokers. Confirmados originalmente con Hernando el
// 2026-07-08 como D/S/V para Canaccord/Nuam/Viewtrade; el 2026-07-09 el catálogo reemplazó "Nuam"
// por "Lima" (código "L") — confirmado en vivo contra el endpoint real. El select de Broker sigue
// guardando el nombre (para no romper BROKER_TO_MARKET_V1 y el filtro de Valor, que dependen del
// nombre), así que acá se traduce a código solo al armar el request.
export const BROKER_NAME_TO_CODE_V1: Record<string, string> = {
	LIMA: 'L',
	// El modal "Nueva Orden" sigue mostrando "Nuam" para el broker nacional por decisión de negocio
	// (ver CLAUDE.md raíz), aunque el catálogo /ordenes/catalogos/brokers reemplazó ese nombre por
	// "Lima" el 2026-07-09 — se resuelve al mismo código.
	NUAM: 'L',
	VIEWTRADE: 'V',
	CANACCORD: 'D',
};

// IEmisorV1.codigoPais usa el código ISO de 2 letras (confirmado en vivo: "PE"/"US"), no el
// código de mercado de 3 letras ("PER"/"USA") de BROKER_TO_MARKET_V1. Única fuente de verdad para
// derivar el broker/país de un emisor — antes estaba duplicado (con las llaves de 3 letras, rotas)
// en format-order-register.ts y useModalManageOrder.ts.
export const COUNTRY_TO_BROKER: Record<string, string> = { PE: 'Nuam', US: 'Viewtrade' };

// Banderas SVG por codigoPais (ISO de 2 letras) — usadas en el autocomplete de Valor/Emisor,
// tanto en el modal "Nueva Orden" como en el filtro de "Registrar Órdenes".
export const COUNTRY_FLAG: Record<string, string> = {
	PE: '/imgs/flags/pe.svg',
	US: '/imgs/flags/us.svg',
};

// Inverso de BROKER_TO_MARKET_V1 pero en ISO de 2 letras, para comparar contra
// IEmisorV1.codigoPais (usado por useGetListInstruments para filtrar Valor según el Broker
// elegido en el filtro).
export const BROKER_TO_COUNTRY_ISO: Record<string, string> = {
	LIMA: 'PE',
	NUAM: 'PE',
	VIEWTRADE: 'US',
	CANACCORD: 'US',
};

// Tamaño grande fijo: se trae todo lo que calce con los filtros server-side (cliente, fechas,
// estado, broker, tipo de precio) en una sola llamada, y Valor/Fecha de vencimiento se filtran en
// el cliente sobre ese resultado.
const MAX_RESULTADOS = 500;

export const buildBuscarOrdenesRequest = (filters: FilterRegisterOrdersSchema): IBuscarOrdenesRequest => {
	const request: IBuscarOrdenesRequest = { page: 1, size: MAX_RESULTADOS };

	if (filters.customer) {
		request.codCliente = filters.customer;
	}

	if (filters.issueDate) {
		request.fechaEmision = filters.issueDate;
	}

	if (filters.expirationDate) {
		request.fechaVencimiento = filters.expirationDate;
	}

	const estadoIds = (filters.status ?? [])
		.map((id) => Number(id))
		.filter((id) => !Number.isNaN(id));
	if (estadoIds.length > 0) {
		request.estadoIds = estadoIds;
	}

	const tipoPrecioId = Number(filters.priceType);
	if (filters.priceType && !Number.isNaN(tipoPrecioId)) {
		request.tipoPrecioId = tipoPrecioId;
	}

	const brokerIds = (filters.broker ?? [])
		.map((name) => BROKER_NAME_TO_CODE_V1[name.toUpperCase()])
		.filter((code): code is string => Boolean(code));
	if (brokerIds.length > 0) {
		request.brokerIds = brokerIds;
	}

	return request;
};

export const filterOrdersClientSide = (
	rows: IOrdenResumenV1[],
	filters: FilterRegisterOrdersSchema,
): IOrdenResumenV1[] => {
	let result = rows;

	if (filters.value) {
		const needle = filters.value.toLowerCase();
		result = result.filter((row) => (row.emisor ?? '').toLowerCase().includes(needle));
	}

	return result;
};

export const formatOrdenResumenV1Adapter = (
	raw: IOrdenResumenV1,
): IOrderApprovalFormat => {
	const [entryDateIso = ''] = (raw.fechaEmision ?? '').split('T');
	const entryTime = (raw.fechaEmision ?? '').split('T')[1]?.slice(0, 5) ?? '';
	const [expirationDateIso = ''] = (raw.fechaVencimiento ?? '').split('T');
	const operation = raw.tipoOrden === 'V' ? 'Venta' : 'Compra';
	const market = BROKER_TO_MARKET_V1[(raw.broker ?? '').toUpperCase()] ?? '';

	return {
		type: '',
		orderNumber: raw.numeroOrden ?? '',
		orderType: '',
		securityCode: raw.emisor ?? '',
		clientCode: raw.codigoCliente ?? '',
		clientName: raw.nombreCliente || raw.codigoCliente || '',
		bursary: '',
		transactionCurrency: '',
		quantityTitles: String(raw.cantidadSolicitada ?? ''),
		market,
		unitPrice: String(raw.precio ?? ''),
		// Jira PYMS-1715 §3.2: "0 si aún no hay ejecución" / "0.00 si aún no hay ejecución" — a
		// diferencia de unitPrice (sin formato de decimales forzado), acá sí se fuerza toFixed(2)
		// porque el spec lo pide explícito para este campo.
		executedQuantity: String(raw.cantidadEjecutada ?? ''),
		averagePrice: raw.precioPromedio != null ? raw.precioPromedio.toFixed(2) : '',
		entryDate: entryDateIso ? formatDateDDMMYYYY(entryDateIso) : '',
		entryTime,
		time: entryTime,
		expirationDate: expirationDateIso ? formatDateDDMMYYYY(expirationDateIso) : '',
		expirationTime: '',
		marketType: raw.broker ?? '',
		status: raw.estado ?? '',
		// raw.id = CSEC11 real, agregado por Hernando (commit e54a3f4, 2026-07-14). 0 se trata
		// igual que "sin identificador" (mismo criterio que usa el propio SP de backend para
		// "sin filtro" — ver CLAUDE.md raíz).
		csec11: raw.id ? String(raw.id) : '',
		flagh: '',
		orderEntryOfficer: '',
		ctia11: '',
		orderStatus: raw.estado ?? '',
		tord11: '',
		flagr11: '',
		crep11: '',
		cmanc11: '',
		mord11: '',
		tip11: '',
		idStatus: '',
		observation: '',
		reason: '',
		reasonDescription: '',
		user: '',
		operation,
	};
};
