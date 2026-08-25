import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IBodyGetClientsRefrendo, IBodyGetOrdersRefrendo, IFilterListResponse, IGetClientListMancomunado, IGetClientsRefrendoResponse, IOrderRefrendo } from "../interfaces/refrendo-masive.interface";

export const getFiltersListRefrendo = (): Promise<BaseResponse<IFilterListResponse[]>> => {
	return httpClient("refrendo/catalogo/tipo-filtro-refrendo", {
		method: "get",
	});
};

export const getClientByNameRefrendo = (body: IBodyGetClientsRefrendo): Promise<BaseResponse<IGetClientsRefrendoResponse[]>> => {
	return httpClient("refrendo/clientes", {
		method: "post",
		body
	});
};

export const getOrdersListRefrendo = (body: IBodyGetOrdersRefrendo): Promise<BaseResponsePaginated<IOrderRefrendo>> => {
	const { params, ...res } = body;
	const { page = 1, size = 5 } = params;

	return httpClient(`refrendo/ordenes?page=${page}&size=${size}`, {
		method: "post",
		body: res
	});
};

export const downloadOrderRefrendo = (body: string[]): Promise<Blob> => {
	return httpClient("refrendo/generar-reporte-pdf", {
		method: "post",
		body,
		config: {
			responseType: "blob",
		},
	});
};

export const refrendoMasive = (body: FormData): Promise<BaseResponse> => {
	return httpClient("refrendo/masivo", {
		method: "post",
		body,
		config: {
			headers: {
				"Content-Type": "multipart/form-data",
			},
		},
	});
};

export const getClientsListMancomunado = (codClient: string): Promise<BaseResponse<IGetClientListMancomunado[]>> => {
	return httpClient(`refrendo/lista-combo?codigoCliente=${codClient}`, {
		method: "post",
	});
};