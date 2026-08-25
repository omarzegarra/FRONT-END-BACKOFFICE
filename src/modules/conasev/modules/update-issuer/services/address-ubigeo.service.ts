import httpClient from "@global/providers/HttpProvider/http.service";
import { GetAddressListBody, UpdateAddressUbigeoBody } from "../interfaces/request/address-ubigeo-request.interface";
import { AddressUbigeoDataResponse } from "../interfaces/response/address-ubigeo-response.interface";

export const getAddressList = (body: GetAddressListBody, params: { [key: string]: number; }): Promise<AddressUbigeoDataResponse> => {
	const { size = 5, page = 1 } = params;

	return httpClient(`reportes/operaciones/listarDirecciones?page=${page}&size=${size}&sort=codEmisor,desc`, {
		method: "post",
		body,
	});
};

export const updateAddress = (body: UpdateAddressUbigeoBody): Promise<unknown> => {
	return httpClient("reportes/operaciones/editarDireccion", {
		method: "post",
		body,
	});
};

export const exportExcelAddress = (): Promise<Blob> => {
	return httpClient("reportes/operaciones/exportarExcel", {
		method: "post",
		config: {
			responseType: "blob",
		},
	});
};