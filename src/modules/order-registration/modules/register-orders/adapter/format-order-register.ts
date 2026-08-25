import dayjs from "dayjs";
import { IEmisorV1, IOrderConfirmSummary, IPreconfirmarOrdenRequest, IActualizarOrdenRequest } from "../interfaces/register-orders.interface";
import { ManageOrderModalSchema } from "../schema/manage-order-modal.schema";
import { COUNTRY_TO_BROKER, BROKER_NAME_TO_CODE_V1 } from "./format-order-list-v1";

// Backend (commit 1b8ac02, back-office-ordenes-backend, 2026-07-27): fechaVencimiento pasa a ser
// obligatorio para TODOS los tipos de vigencia, no solo Fecha exacta — "Solo hoy" (código '3') ya
// no lo resuelve solo el backend (antes calculaba fecVen=hoy internamente sin necesitar el campo).
// Hay que mandarlo siempre: la fecha elegida cuando es Fecha exacta, o la de hoy cuando es Solo hoy.
const resolverFechaVencimiento = (tipoVigenciaId: number, date: string | undefined): string =>
	tipoVigenciaId === 2 ? (date ?? '') : dayjs().format('YYYY-MM-DD');

// Catálogo modalidad-orden (DIGIDE=2119), verificado con SQL directo contra BOLSA.CNFF002
// el 2026-07-13 — solo 2 códigos reales, ver CLAUDE.md del backend.
const MODALIDAD_ORDEN_ID: Record<string, number> = {
	'Escritas': 3,
	'Aplicación web': 1,
};

// Catálogo mercado-operacion (DIGIDE=1000), verificado el 2026-07-13. Derivado del país del
// emisor: Nacional (PE) -> Mercado Bursátil-BVL, Extranjero (US) -> Mercado Extranjero.
const MERCADO_OPERACION_ID: Record<string, number> = {
	PE: 1,
	US: 3,
};

// Inverso puntual de BROKER_NAME_TO_CODE_V1 (format-order-list-v1.ts) para el flujo de editar:
// ahí form.broker llega como letra de catálogo ("L"/"V"/"D"), no como nombre. Se usa "Nuam" (no
// "Lima") para el código "L" por la misma decisión de negocio que ya sigue COUNTRY_TO_BROKER en
// el flujo de nueva orden (ver CLAUDE.md raíz).
export const BROKER_CODE_TO_NAME_V1: Record<string, string> = { L: 'Nuam', V: 'Viewtrade', D: 'Canaccord' };

export const buildOrderConfirmSummary = (
	form: ManageOrderModalSchema,
	issuer: IEmisorV1 | undefined,
	isEditFlow = false,
): IOrderConfirmSummary => {
	// Editar (SBI-196): a diferencia de "Nueva Orden", el form ya viene precargado con los códigos
	// del backend (ver populate-effect en useModalManageOrder.ts) en vez de las etiquetas de UI:
	// orderType es "C"/"V", typePrice es "1"/"2" (TYPE_PRICE), y broker es la letra del catálogo
	// (solo seteada cuando el mercado es extranjero — nunca para órdenes nacionales).
	const orderType = isEditFlow
		? (form.orderType === 'V' ? 'Venta' : 'Compra')
		: (form.orderType === 'Venta' ? 'Venta' : 'Compra');
	const quantity   = Number(form.quantity).toLocaleString('en-US');
	const symbol     = issuer?.nemonico ?? form.emitter ?? '';
	const broker     = isEditFlow
		? (form.market === '3' ? (BROKER_CODE_TO_NAME_V1[form.broker ?? ''] ?? '') : 'Nuam')
		: (form.broker || (COUNTRY_TO_BROKER[issuer?.codigoPais ?? ''] ?? ''));
	const isFixed    = isEditFlow ? form.typePrice === '2' : form.typePrice === 'Precio fijo';
	const priceLabel = isFixed ? 'Precio Fijo' : 'Precio de mercado';
	const priceValue = isFixed ? (form.fixedPrice ?? '—') : '—';
	// Rediseño de vigencia (reunión PO, 2026-07-22): solo quedan '2' (Fecha exacta) y '3' (Solo
	// hoy) — se quita la rama de '1' (Días), retirada del UI.
	let vigencia = 'Solo hoy';
	if (form.typeValidity === '2') vigencia = form.date ?? 'Solo hoy';
	return { orderType, symbol, quantity, priceLabel, priceValue, broker, vigencia };
};

// Editar (HU-4, endpoint v1 PREVIEW/CONFIRM): a diferencia de buildPreconfirmarRequest (creación),
// acá el form YA viene precargado con los códigos reales del backend (orderType "C"/"V", typePrice
// "1"/"2", typeValidity "1"/"2"/"3", market "1"/"3", broker letra de catálogo — ver populate-effect
// en useModalManageOrder.ts) — no hace falta derivar nada de issuer.codigoPais ni de nombres de
// broker, solo parsear a número. Validado en vivo el 2026-07-21 contra POST .../{id}/preconfirmar
// y PUT .../{id}.
export const buildActualizarOrdenRequest = (
	form: ManageOrderModalSchema,
	issuer: IEmisorV1 | undefined,
	transmisionActiva: boolean,
): IActualizarOrdenRequest => {
	const tipoPrecioId = Number(form.typePrice);
	const isFixed = tipoPrecioId === 2;
	const tipoVigenciaId = Number(form.typeValidity);

	return {
		tipoOrden: form.orderType === 'V' ? 'V' : 'C',
		clienteCodigo: form.customer,
		modalidadOrdenId: Number(form.orderMode),
		emisorCodigo: issuer?.nemonico ?? form.emitter ?? '',
		cantidad: Number(form.quantity),
		tipoPrecioId,
		// Alineación con DMA (2026-08-05, ver CLAUDE.md): en Precio de mercado el precio nunca se
		// deriva de marketdata en el backend, se persiste tal cual lo que manda el cliente — por eso
		// va 0 explícito, no undefined (el backend está dejando de calcularlo por su cuenta).
		precio: isFixed ? Number(form.fixedPrice) : 0,
		// Alineación con order-dma-services (referencia de producción, confirmado el 2026-07-30):
		// el contrato de backend ya no manda tipoVigenciaId — DMA nunca tuvo ese concepto, solo una
		// fecha de vencimiento explícita, siempre obligatoria. "Tipo de vigencia" sigue existiendo
		// como selector en el UI (Fecha exacta/Solo hoy) por claridad, pero es 100% frontend: acá
		// solo se usa como variable local para resolver la fecha correcta, nunca viaja en el body.
		fechaVencimiento: resolverFechaVencimiento(tipoVigenciaId, form.date),
		mercadoOperacionId: Number(form.market),
		brokerId: form.broker ?? '',
		transmisionActiva,
		// clientOrderId/originalClientOrderId ya no se generan/mandan acá — el backend los resuelve
		// solo (ver nota en IActualizarOrdenRequest).
	};
};

export const buildPreconfirmarRequest = (
	form: ManageOrderModalSchema,
	issuer: IEmisorV1 | undefined,
	transmisionActiva: boolean,
): IPreconfirmarOrdenRequest => {
	const isFixed = form.typePrice === 'Precio fijo';
	const tipoVigenciaId = Number(form.typeValidity);
	const brokerName = (form.broker || (COUNTRY_TO_BROKER[issuer?.codigoPais ?? ''] ?? '')).toUpperCase();

	return {
		tipoOrden: form.orderType === 'Venta' ? 'V' : 'C',
		clienteCodigo: form.customer,
		modalidadOrdenId: MODALIDAD_ORDEN_ID[form.orderMode] ?? 0,
		emisorCodigo: issuer?.nemonico ?? form.emitter ?? '',
		cantidad: Number(form.quantity),
		tipoPrecioId: isFixed ? 2 : 1,
		// Alineación con DMA (2026-08-05, ver CLAUDE.md) — mismo criterio que buildActualizarOrdenRequest.
		precio: isFixed ? Number(form.fixedPrice) : 0,
		// Ver mismo comentario en buildActualizarOrdenRequest: tipoVigenciaId ya no viaja al
		// backend (alineación con order-dma-services), solo se usa acá para resolver la fecha.
		fechaVencimiento: resolverFechaVencimiento(tipoVigenciaId, form.date),
		mercadoOperacionId: MERCADO_OPERACION_ID[issuer?.codigoPais ?? ''] ?? 1,
		brokerId: BROKER_NAME_TO_CODE_V1[brokerName] ?? '',
		transmisionActiva,
		// clientOrderId ya no se genera acá — es opcional (commit a077a00 del backend), el backend
		// lo genera solo si no viene (mismo criterio DMA).
	};
};
