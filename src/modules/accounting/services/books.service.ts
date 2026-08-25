import httpClient from "@global/providers/HttpProvider/http.service";
import { IBookRequest } from "../interfaces/request/book.request.interface";

export const exportDailyBook = (body: IBookRequest): Promise<Blob> => {
	return httpClient('contabilidad/libroDiario/exportar', {
		method: 'post',
		body,
		config: {
			responseType: "blob",
		},
	});
};

export const generateDailyBook = (body: FormData): Promise<{ data: Blob; headers: Record<string, string> }> => {
	return httpClient('contabilidad/libroDiario/generarLibro', {
		method: 'post',
		body,
		config: {
			headers: {
				"Content-Type": "multipart/form-data",
			},
			responseType: "blob",
		},
		expectedType: "Blob"
	});
};


export const exportGeneralLedger = (body: IBookRequest): Promise<Blob> => {
	return httpClient('/contabilidad/libroMayor/exportar', {
		method: 'post',
		body,
		config: {
			responseType: "blob",
		},
	});
};

export const generateGeneralLedger = (body: FormData): Promise<{ data: Blob; headers: Record<string, string> }> => {
	return httpClient('contabilidad/libroMayor/generarLibro', {
		method: 'post',
		body,
		config: {
			headers: {
				"Content-Type": "multipart/form-data",
			},
			responseType: "blob",
		},
		expectedType: "Blob"
	});
};