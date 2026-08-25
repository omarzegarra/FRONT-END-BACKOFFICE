import httpClient from "@global/providers/HttpProvider/http.service";
import { ExportSalesRequest, GenerateReportSIRERequest } from "../interfaces/request/sales.request.interface";

export const exportSales = (body: ExportSalesRequest): Promise<Blob> => {
	return httpClient('contabilidad/ventas/exportar', {
		method: 'post',
		body,
		config: {
			responseType: "blob",
		},
	});
};

export const generateElectronicBookSales = (body: FormData): Promise<{ data: Blob; headers: Record<string, string> }>=> {
	return httpClient('contabilidad/ventas/generarLibroElec', {
		method: 'post',
		body,
		config: {
			headers: {
				"Content-Type": "multipart/form-data",
			},
			responseType: "blob",
		},
		expectedType: "Blob",
	});
};

export const generateReportSireSales = (body: GenerateReportSIRERequest): Promise<Blob> => {
	return httpClient('contabilidad/ventas/exportarReporteSire', {
		method: 'post',
		body,
		config: {
			responseType: "blob",
		},
	});
};