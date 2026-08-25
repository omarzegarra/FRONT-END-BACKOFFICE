// PRUEBA acotada a este módulo (2026-08-21) — ver register-orders-http-client.ts para el detalle
// completo y cómo revertir. Reemplaza al httpClient global solo en este archivo.
import httpClient from "./register-orders-http-client";
import { IGetCatalogResponse, IGetListClientResponse, IGetListClientsRequest, IGetListIssuersResponse, IEmisorV1, IClienteV1, IBuscarOrdenesRequest, IBuscarOrdenesResponse, IPreconfirmarOrdenRequest, IPreconfirmarOrdenResponse, IActualizarOrdenRequest, IActualizarOrdenResponse, IOrdenDetalleV1, IAnularOrdenRequest, IAnularPreconfirmarResponse, IRegistrarOrdenResponse, IPreconfirmarMasivoItem, IRegistroMasivoResponse } from "../interfaces/register-orders.interface";
import { BaseResponse } from "@global/global.interface";

interface IClientSearchItem {
	codCliente: number;
	nombreCliente: string;
}

export const getClientsBySearch = (search: string): Promise<BaseResponse<IClienteV1[]>> => {
	return httpClient('ordenes/clientes', {
		method: 'get',
		params: { texto: search },
	});
};

export const getListIssuers = (search: string): Promise<BaseResponse<IEmisorV1[]>> => {
	return httpClient('ordenes/emisores', {
		method: 'get',
		params: { texto: search },
	});
};

export const getListMarketOperations = (): Promise<BaseResponse<IGetCatalogResponse[]>> => {
	return httpClient(`ordenes/listados/mercado`, {
		method: "get",
	});
};

export const getListOrderType = (): Promise<BaseResponse<IGetCatalogResponse[]>> => {
	return httpClient(`ordenes/listados/tipo-orden`, {
		method: "get",
	});
};

export const getListOperationType = (): Promise<BaseResponse<IGetCatalogResponse[]>> => {
	return httpClient(`ordenes/listados/tipo-operacion`, {
		method: "get",
	});
};

export const getListFormatType = (): Promise<BaseResponse<IGetCatalogResponse[]>> => {
	return httpClient(`ordenes/listados/tipo-formato`, {
		method: "get",
	});
};

export const getListModalityOrder = (): Promise<BaseResponse<IGetCatalogResponse[]>> => {
	return httpClient(`ordenes/listados/modalidad-orden`, {
		method: "get",
	});
};

export const getListBrokersOrder = (): Promise<BaseResponse<IGetCatalogResponse[]>> => {
	return httpClient(`ordenes/listados/broker`, {
		method: "get",
	});
};

export const getListEstadosV1 = (): Promise<BaseResponse<IGetCatalogResponse[]>> => {
	return httpClient(`ordenes/catalogos/estados`, { method: "get" });
};

export const getListBrokersV1 = (): Promise<BaseResponse<IGetCatalogResponse[]>> => {
	return httpClient(`ordenes/catalogos/brokers`, { method: "get" });
};

export const getListMotivosAnulacionV1 = (): Promise<BaseResponse<IGetCatalogResponse[]>> => {
	return httpClient(`ordenes/catalogos/motivos-anulacion`, { method: "get" });
};

// Reemplaza al legacy GET /ordenes/listados/tipo-precio (migrado 2026-08-11) — mismo shape
// {codigo, descripcion} y misma fuente de datos (CatalogosController.listarTiposPrecio() llama a
// listadoService.obtenerListado1(Constant.TIPO_PRECIO), idéntico al legacy), confirmado leyendo
// ambos controllers — codes y descripciones no cambian, solo la ruta.
export const getListTiposPrecioV1 = (): Promise<BaseResponse<IGetCatalogResponse[]>> => {
	return httpClient(`ordenes/catalogos/tipos-precio`, { method: "get" });
};

// Reemplaza al GET /ordenes/ordenes, retirado por el backend el 2026-07-08 (ahora es
// POST /ordenes/ordenes/buscar, con body en vez de query params y paginación real).
export const buscarOrdenesV1 = (body: IBuscarOrdenesRequest): Promise<BaseResponse<IBuscarOrdenesResponse>> => {
	return httpClient(`ordenes/ordenes/buscar`, { method: "post", body });
};

export const preconfirmarOrden = (body: IPreconfirmarOrdenRequest): Promise<BaseResponse<IPreconfirmarOrdenResponse>> => {
	return httpClient(`ordenes/ordenes/preconfirmar`, {
		method: "post",
		body,
	});
};

// CONFIRM de creación (v1) — reemplaza al legacy POST /ordenes/save (migrado 2026-08-03). El
// backend decide internamente síncrono (transmisionActiva=false, persiste directo) vs. asíncrono
// (transmisionActiva=true, publica a FIX y responde "En proceso"; persiste al confirmar FIX).
export const registrarOrdenV1 = (body: IPreconfirmarOrdenRequest): Promise<BaseResponse<IRegistrarOrdenResponse>> => {
	return httpClient(`ordenes/ordenes`, {
		method: "post",
		body,
	});
};

// PREVIEW de edición (HU-4) — mismas reglas/advertencias que preconfirmarOrden, sin persistir.
export const preconfirmarActualizacion = (
	id: string,
	body: IActualizarOrdenRequest
): Promise<BaseResponse<IPreconfirmarOrdenResponse>> => {
	return httpClient(`ordenes/ordenes/${id}/preconfirmar`, {
		method: "post",
		body,
	});
};

// CONFIRM de edición (HU-4) — persiste la modificación. Validado en vivo el 2026-07-21 contra una
// orden con vigencia "Días": a diferencia del legacy (POST /ordenes/save), recalcula bien la fecha
// de vencimiento en vez de dejarla null (lo que rompía el estado a "Expirada").
export const actualizarOrdenV1 = (
	id: string,
	body: IActualizarOrdenRequest
): Promise<BaseResponse<IActualizarOrdenResponse>> => {
	return httpClient(`ordenes/ordenes/${id}`, {
		method: "put",
		body,
	});
};

// Anular orden (v1, PUT /ordenes/ordenes/{id}/anular) — reemplaza al legacy
// POST /ordenes/anular-aprobacion (ver useModalCancelOrder.ts). Migrado el 2026-07-30.
export const anularOrdenV1 = (
	id: string,
	body: IAnularOrdenRequest
): Promise<BaseResponse<void>> => {
	return httpClient(`ordenes/ordenes/${id}/anular`, {
		method: "put",
		body,
	});
};

// Preconfirmación de anulación (v1, POST /ordenes/ordenes/{id}/anular/preconfirmar) — HU-5 PREVIEW
// (PYMS-1714 §3.4): solo warnings de mercado, no bloqueantes. Sin body — la vía y las advertencias
// se resuelven 100% server-side a partir de la orden.
export const preconfirmarAnulacionV1 = (
	id: string
): Promise<BaseResponse<IAnularPreconfirmarResponse>> => {
	return httpClient(`ordenes/ordenes/${id}/anular/preconfirmar`, {
		method: "post",
	});
};

// Detalle de orden (v1) — usado por el modal "Detalle de la orden". Reemplaza a
// getOrderByOrderNumber (legacy, order-registration.service.ts) solo ahí; el modal Editar sigue
// usando el legacy vía useGetOrderDetail (comparten shape distinto, ver useModalManageOrder.ts).
export const obtenerOrdenV1 = (id: string): Promise<BaseResponse<IOrdenDetalleV1>> => {
	return httpClient(`ordenes/ordenes/${id}`, { method: "get" });
};

// PREVIEW de registro masivo (HU-6, CA-05/CA-06) — POST /ordenes/ordenes/masivo/preconfirmar.
// Campo multipart real: "archivo" (no "file", como mandaba el legacy /ordenes/save-masivo, que
// nunca llegó a existir en el contrato v1 — ver register-orders.interface.ts).
//
// "transmisionActiva" (2026-08-21) — el controller lo declara @RequestPart obligatorio
// (OrdenesController.java) y hasta ahora nunca se mandaba, lo que hacía fallar SIEMPRE la request
// con 400 "Required request part 'transmisionActiva' is not present" apenas se adjuntaba un
// archivo — confirmado en vivo. No hay ningún control propio de transmisión en este modal (ver
// Figma de Registro Masivo); es el mismo toggle global de la pantalla que usa el resto del módulo.
//
// RETRACTADO (2026-08-21) — quitar el Content-Type manual NO era un anti-patrón inofensivo, era
// necesario dejarlo. `register-orders-http-client.ts` fija "Content-Type: application/json" como
// default de la instancia de axios (para el resto de los endpoints JSON del módulo). Sin un
// Content-Type explícito que lo pise en esta llamada puntual, axios ve ese default JSON y, aunque
// `body` es un FormData real, lo convierte a texto JSON en vez de mandarlo como multipart —
// confirmado en vivo (el archivo se perdía por completo, el body llegaba al backend como
// `{"archivo":{},"transmisionActiva":"true"}`) y reproducido con un test aislado de axios. El
// backend, al no recibir Content-Type multipart, rechazaba la ruta de `/masivo/preconfirmar` y el
// request cae por una colisión de ruteo de WebFlux en `/{id}/preconfirmar` — de ahí el
// `400 "Type mismatch."` que se veía en pantalla.
// Se restaura el mismo patrón ya usado en 60+ endpoints de carga de archivos de este mismo
// frontend (ej. `plan-contable-maestro.service.ts`): forzar "multipart/form-data" por request para
// pisar el default JSON de la instancia — el navegador/axios sigue completando el boundary real.
const MULTIPART_HEADERS = { headers: { "Content-Type": "multipart/form-data" } };

export const preconfirmarMasivo = (
	archivo: File,
	transmisionActiva: boolean,
): Promise<BaseResponse<IPreconfirmarMasivoItem[]>> => {
	const body = new FormData();
	body.append("archivo", archivo);
	body.append("transmisionActiva", String(transmisionActiva));
	return httpClient(`ordenes/ordenes/masivo/preconfirmar`, {
		method: "post",
		body,
		config: MULTIPART_HEADERS,
	});
};

// CONFIRM de registro masivo (HU-6, CA-08) — POST /ordenes/ordenes/masivo. Ver comentario de
// preconfirmarMasivo — mismo fix de "transmisionActiva" y mismo motivo para forzar Content-Type.
export const registrarMasivo = (
	archivo: File,
	transmisionActiva: boolean,
): Promise<BaseResponse<IRegistroMasivoResponse>> => {
	const body = new FormData();
	body.append("archivo", archivo);
	body.append("transmisionActiva", String(transmisionActiva));
	return httpClient(`ordenes/ordenes/masivo`, {
		method: "post",
		body,
		config: MULTIPART_HEADERS,
	});
};
