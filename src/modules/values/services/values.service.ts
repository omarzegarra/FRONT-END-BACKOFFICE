import httpClient from "@global/providers/HttpProvider/http.service";
import { GetResponseApplicationsSchema, GetResponseInvestmentsSchema } from "../modules/register-letters/schemas/letter-instruction.schema";
import { IBodyRegisterNewValueResponse } from "../interfaces/response/register-new-value.interface";
import { IBodyRegisterNewValueRequest, IBodyUpdateValueRequest } from "../interfaces/request/register-new-value.interface";
import { BaseResponse } from "@global/global.interface";

export const getInvestments = (param: string): Promise<GetResponseInvestmentsSchema> => {
	return httpClient(`valor/listarInversiones?parametro=${param}`, {
		method: "get",
	});
};

export const getApplications = (): Promise<GetResponseApplicationsSchema> => {
	return httpClient("valor/listarAplicaciones", {
		method: "get",
	});

};

export const registerNewValue = (body: IBodyRegisterNewValueRequest): Promise<IBodyRegisterNewValueResponse> => {
	return httpClient("valor", {
		method: "post",
		body
	});
};

export const updateNewValue = (body: IBodyUpdateValueRequest): Promise<BaseResponse> => {
	return httpClient("valor", {
		method: "put",
		body
	});
};