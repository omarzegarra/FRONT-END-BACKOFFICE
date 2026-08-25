
import httpClient from "@global/providers/HttpProvider/http.service";
import { IGetPatrimoniesResponse, IGetPatrimoniesWithAccountResponse } from "../interfaces/response/patrimony.interface";
import { IGetPatrimoniesRequest, IGetPatrimoniesWithAccountRequest } from "../interfaces/request/patrimony.interface";

export const getPatrimonies = (body: IGetPatrimoniesRequest): Promise<IGetPatrimoniesResponse> => {
	return httpClient("patrimonio/listar", {
		method: "post",
		body: body
	});
};

export const getPatrimoniesWithAccount = (body: IGetPatrimoniesWithAccountRequest, params: { [key: string]: number; }): Promise<IGetPatrimoniesWithAccountResponse> => {
	const { page = 1, size = 5 } = params;

	return httpClient(`patrimonio/litarPatrimoniosCuentas?page=${page}&size=${size}&sort=libreria,asc`, {
		method: "post",
		body: body
	});
};
