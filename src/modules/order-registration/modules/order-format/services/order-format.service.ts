import httpClient from "@global/providers/HttpProvider/http.service";
import { IOrderFormatDownloadBody } from "../interfaces/order-format.inteface";

export const downloadOrderFormat = (body: IOrderFormatDownloadBody): Promise<Blob> => {
	return httpClient('ordenes/descargar-formato', {
		method: 'post',
		body,
		config: {
			responseType: "blob",
		},
	});
};