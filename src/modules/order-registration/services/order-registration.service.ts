import httpClient from "@global/providers/HttpProvider/http.service";
import { IOrderApprovalFilter, IOrderApprovalResponse } from "../interface/approval.interface";
import { BaseResponse } from "@global/global.interface";
import { IDeleteApprovalOrderBody, IGetCatalogResponse, IGetOrderApprovalBody, IOrderDetail } from "../modules/register-orders/interfaces/register-orders.interface";

export const ordersToBeapprovedList = (body: IOrderApprovalFilter): Promise<BaseResponse<IOrderApprovalResponse>> => {
	const { params: { size = 5, page = 1 }, ...resBody } = body;

	return httpClient(`ordenes/visor/ordenes-aprobar?page=${page}&size=${size}`, {
		method: "post",
		body: resBody
	});
};

export const getOrderStatus = (): Promise<BaseResponse<IGetCatalogResponse[]>> => {
	return httpClient(`ordenes/listados/estado-orden`, {
		method: "get",
	});
};

export const deleteApprovalOrder = (body: IDeleteApprovalOrderBody): Promise<BaseResponse> => {
	return httpClient(`ordenes/anular-aprobacion`, {
		method: "post",
		body
	});
};

export const getOrderByOrderNumber = (body: IGetOrderApprovalBody): Promise<BaseResponse<IOrderDetail>> => {
	return httpClient(`ordenes/obtener-orden`, {
		method: "post",
		body
	});
};