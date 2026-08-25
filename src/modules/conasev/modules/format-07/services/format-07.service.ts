import httpClient from "@global/providers/HttpProvider/http.service";

export const generateSMV = (body: FormData): Promise<Blob> => {
	return httpClient("reportes/conasev/formato07/generarSMV", {
		method: "post",
		body,
		config: {
			headers: {
				"Content-Type": "multipart/form-data",
			},
			responseType: "blob",
		},
	});
};

export const generateRut = (body: FormData): Promise<Blob> => {
	return httpClient("reportes/conasev/formato07/agregarRut", {
		method: "post",
		body,
		config: {
			headers: {
				"Content-Type": "multipart/form-data",
			},
			responseType: "blob",
		},
	});
};