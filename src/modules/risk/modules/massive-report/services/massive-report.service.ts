import httpClient from "@global/providers/HttpProvider/http.service";
import { MassiveReportRequest, MassiveReportResponse } from "../interfaces/massive-report.interface";
import { ProcessMassivePDFRequest } from "../interfaces/process-massive.interface";

export const massiveReportList = (body: MassiveReportRequest): Promise<MassiveReportResponse> => {
	return httpClient("procesoMasivo/listarReporteMasivo", {
		method: "post",
		body
	});
};

export const processMassivePDF = (body: ProcessMassivePDFRequest): Promise<Blob> => {
	return httpClient("risk-rating/pdf-proceso-masivo", {
		method: "post",
		body,
		config: {
			responseType: "blob",
		},
	});
};

export const downloadIndividualReport = (id: number): Promise<Blob> => {
	return httpClient(`risk/descargarReporte`, {
		method: "post",
		config: {
			responseType: "blob",
		},
		body: {
			idProcesoMasivo: id,
		},
	});
};