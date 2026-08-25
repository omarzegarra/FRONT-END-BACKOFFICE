import httpClient from "@global/providers/HttpProvider/http.service";
import { CompareSIREResponse } from "../interfaces/request/accounting.interface";
import {
	DescargarDocumentosSireRequest,
	ExportPurchaseRequest,
	ExportReportSirePurchase,
	FacturaSire,
	GenerateDetraccionesPurchaseRequest,
	PeriodoDescargaResponse,
} from "../interfaces/request/purcharse.request.interface";

export const exportPurchase = (body: ExportPurchaseRequest): Promise<Blob> => {
	return httpClient('contabilidad/compras/exportar', {
		method: 'post',
		body,
		config: {
			responseType: "blob",
		},
	});
};

export const generateElectronicBookPurchase = (body: FormData): Promise<{ data: Blob; headers: Record<string, string> }> => {
	return httpClient('contabilidad/compras/generarLibroElec', {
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

export const generateNoDomiciliaryBookPurchase = (body: FormData): Promise<{ data: Blob; headers: Record<string, string> }> => {
	return httpClient('contabilidad/compras/generarLibroElecNoDomiciliado', {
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

export const generateReportSirePurchase = (body: ExportReportSirePurchase): Promise<Blob> => {
	return httpClient('contabilidad/compras/exportarReporteSire', {
		method: 'post',
		body,
		config: {
			responseType: "blob",
		},
	});
};


export const generateReportSirePurchaseComplement = (body: ExportReportSirePurchase): Promise<Blob> => {
	return httpClient('contabilidad/compras/exportarReporteSireComplemento', {
		method: 'post',
		body,
		config: {
			responseType: "blob",
		},
	});
};

export const listarFacturasSire = (body: ExportReportSirePurchase): Promise<FacturaSire[]> => {
	return httpClient('contabilidad/compras/listarFacturasSire', {
		method: 'post',
		body,
	});
};

export const descargarDocumentosSire = (
	body: DescargarDocumentosSireRequest,
): Promise<{ data: Blob; status: number }> => {
	return httpClient("contabilidad/compras/descargarDocumentos", {
		method: "post",
		body,
		expectedType: "Blob",
	});
};

export const generarDetraccionesPurchase = (
	body: GenerateDetraccionesPurchaseRequest,
): Promise<CompareSIREResponse> => {
	return httpClient('contabilidad/compras/generarDetracciones', {
		method: 'post',
		body,
	});
};

export const getPeriodoDescarga = (codemp: string[]): Promise<PeriodoDescargaResponse> => {
	return httpClient('contabilidad/compras/periodoDescarga', {
		method: 'post',
		body: { codemp },
	});
};
