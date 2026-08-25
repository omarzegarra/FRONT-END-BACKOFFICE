import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IGetCuotasByParticipantAndFundResponse, IGetInvestmentCommissionResponse, IGetInvestmentValueResponse, IGetCatalogElementResponse, IGetValueQuotaResponse, IRegisterRequestFormBody, IRegisterRequestResponse } from "../interfaces/register-request.interface";

export const getPromotorData = (promotorCode: string): Promise<BaseResponse<IGetCatalogElementResponse>> => {
    return httpClient(`fondos-publicos/listar/findPromotorByCodigo?codPromotor=${promotorCode}`, {
        method: "get",
    });
}

export const getValueQuota = (investmentFundCode: string, investmentDate: string): Promise<BaseResponse<IGetValueQuotaResponse>> => {
    return httpClient(`fondos-publicos/getValorCuotaXdia?codigoFondo=${investmentFundCode}&dia=${investmentDate}`, {
        method: "get",
    });
}

export const getCuotasByParticipantAndFund = (participantCode: string, investmentFundCode: string): Promise<BaseResponse<IGetCuotasByParticipantAndFundResponse>> => {
    return httpClient(`fondos-publicos/inversiones/getCuotasByClientAndFund/${participantCode}/${investmentFundCode}`, {
        method: "get",
    });
}

export const getInvesmentValue = (investmentFundCode: string, investmentDate: string, quotasQuantity): Promise<BaseResponse<IGetInvestmentValueResponse>> => {
    return httpClient(`fondos-publicos/calcularInversionFondo?codigoFondo=${investmentFundCode}&fechaInversion=${investmentDate}&cantCuotas=${quotasQuantity}`, {
        method: "get",
    });
}

export const getInvestmentComission = (investmentFundCod: string, amountDeposited: string): Promise<BaseResponse<IGetInvestmentCommissionResponse>> => {
    return httpClient(`fondos-publicos/calculate-commissions-intermediation`, {
        method: "post",
        body: {
            codigoFondo: investmentFundCod,
            importeInversion: amountDeposited
        }
    });
}

export const saveInvestmentRequest = (body: IRegisterRequestFormBody): Promise<BaseResponse<IRegisterRequestResponse>> => {
    return httpClient(`fondos-publicos/insertarSolicitud`, {
        method: "post",
        body
    });
};
