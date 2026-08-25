import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IGetCatalogElementResponse, IRegisterRequestFormBody, IRegisterRequestResponse } from "../interfaces/register-request.interface";

export const getPromotorData = (promotorCode: string): Promise<BaseResponse<IGetCatalogElementResponse>> => {
    return httpClient(`fondos-publicos/listar/findPromotorByCodigo?codPromotor=${promotorCode}`, {
        method: "get",
    });
}

export const saveInvestmentRequest = (body: IRegisterRequestFormBody): Promise<BaseResponse<IRegisterRequestResponse>> => {
    return httpClient(`ffmm-saf/insertarSolicitud`, {
        method: "post",
        body
    });
};
