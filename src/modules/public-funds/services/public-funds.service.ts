import httpClient from "@global/providers/HttpProvider/http.service";
import { BaseResponse } from "@global/global.interface";
import { IGetCatalogElementResponse, IGetFundConfigResponse, IGetListInvestmentFundsResponse } from "../modules/register-request/interfaces/register-request.interface";
import { IGetPlacementTypeResponse, IPublicFundSubscriptionDetails } from "../interfaces/public-funds.interface";


export const getListFundDispPropio = (usuario: String): Promise<BaseResponse<IGetListInvestmentFundsResponse[]>> => {
    return httpClient(`fondos-publicos/listar/colocador-propio/fondos-disp?usuario=${usuario}`, {
        method: "get",
    });
}

export const getListFundTesoreriaPropio = (usuario: String): Promise<BaseResponse<IGetListInvestmentFundsResponse[]>> => {
    return httpClient(`fondos-publicos/listar/colocador-propio/fondos?usuario=${usuario}`, {
        method: "get",
    });
}

export const getListFundLegalConsultaPropio = (usuario: String): Promise<BaseResponse<IGetListInvestmentFundsResponse[]>> => {
    return httpClient(`fondos-publicos/listar/colocador-propio/fondos-libres?usuario=${usuario}`, {
        method: "get",
    });
}

export const getListFundDispTercero = (): Promise<BaseResponse<IGetListInvestmentFundsResponse[]>> => {
    return httpClient(`fondos-publicos/listar/colocador-tercero/fondos-disp`, {
        method: "get",
    });
}

export const getListFundTesoreriaTercero = (): Promise<BaseResponse<IGetListInvestmentFundsResponse[]>> => {
    return httpClient(`fondos-publicos/listar/colocador-tercero/fondos`, {
        method: "get",
    });
}

export const getListFundLegalConsultaTercero = (): Promise<BaseResponse<IGetListInvestmentFundsResponse[]>> => {
    return httpClient(`fondos-publicos/listar/colocador-tercero/fondos-libres`, {
        method: "get",
    });
}

export const getFondoExtraInfo = (codFondo: string): Promise<BaseResponse<IGetFundConfigResponse>> => {
    return httpClient(`fondos-publicos/get-found-config?codigoFondo=${codFondo}`, {
        method: "get",
    });
}

export const getPaymentOrigins = (): Promise<BaseResponse<IGetCatalogElementResponse[]>> => {
    return httpClient(`fondos-publicos/listar/procedencia-abono`, {
        method: "get",
    });
}

export const getPaymentOriginsDetails = (): Promise<BaseResponse<IGetCatalogElementResponse[]>> => {
    return httpClient(`fondos-publicos/listar/detalle-procedencia-abono`, {
        method: "get",
    });
}


export const getInvestmentInfoColPropio = (codReg: string): Promise<BaseResponse<IPublicFundSubscriptionDetails>> => {
    return httpClient(`fondos-publicos/colocador-propio/getDetalleSuscripcion?codReg=${codReg}`, {
        method: "get",
    });
}

export const getInvestmentInfoColTercero = (codReg: string): Promise<BaseResponse<IPublicFundSubscriptionDetails>> => {
    return httpClient(`fondos-publicos/colocador-tercero/getDetalleSuscripcion?codReg=${codReg}`, {
        method: "get",
    });
}

export const getPlacementType = (codReg: string): Promise<BaseResponse<IGetPlacementTypeResponse>> => {
    return httpClient(`fondos-publicos/tipoColocador?codRegistro=${codReg}`, {
        method: "get",
    });
}