import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { ICatalogData } from "modules/customer-registration/interface/response-customer-registration";
import { IBaseBodyTableApproval } from "../interface/table-approval.interface";

export const getReasonsList = (): Promise<BaseResponse<ICatalogData[]>> => {
	return httpClient("ordenes/listados/motivo", {
		method: "get",
	});
};

export const tableOrderApproval = (body: IBaseBodyTableApproval): Promise<BaseResponse> => {
	return httpClient("ordenes/aprobar-orden-mesa", {
		method: "post",
		body
	});
};

export const gerencyOrderApproval = (body: IBaseBodyTableApproval): Promise<BaseResponse> => {
	return httpClient("ordenes/aprobar-orden-gerencia", {
		method: "post",
		body
	});
};