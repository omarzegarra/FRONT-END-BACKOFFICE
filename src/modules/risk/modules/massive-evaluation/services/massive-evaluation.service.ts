import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const downloadTemplateEvaluation = (): Promise<Blob> => {
	return httpClient("risk/descargarPlantilla", {
		method: "post",
		config: {
			responseType: "blob",
		},
	});
};

export const consultMassiveProcess = (body: FormData): Promise<BaseResponse> => {
	return httpClient("procesoMasivo/consulta", {
		method: "post",
		body,
		config: {
			headers: {
				"Content-Type": "multipart/form-data",
			},
		},
	});
};