import httpClient from "@global/providers/HttpProvider/http.service";
import { TranferAllAccountResponse, TranferOnlyAccountResponse } from "../interfaces/response/tranfer.interface";

export const tranferOnlyAccount = (body: FormData): Promise<TranferOnlyAccountResponse> => {
	return httpClient("cuenta/transferir", {
		method: "post",
		body: body,
		config: {
			headers: {
				"Content-Type": "multipart/form-data",
			},
		},
	});
};

export const tranferAllAccount = (body: FormData): Promise<TranferAllAccountResponse> => {
	return httpClient("cuenta/transferirTodos", {
		method: "post",
		body: body,
		config: {
			headers: {
				"Content-Type": "multipart/form-data",
			},
		},
	});
}