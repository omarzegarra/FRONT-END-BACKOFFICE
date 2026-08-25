import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IGetFMListInvestmentFundsResponse, IGetFMListParticipantsRequest, IGetFMListParticipantsResponse, IFMParticipantsAndQuoteValueResponse, IRedemptionCalculatorResponse } from "modules/mutual-funds/interfaces/mutual-funds.interface";
import { IRedemptionCalculatorBody } from "../interfaces/calculator.interface";

export const getFMListParticipants = (body: IGetFMListParticipantsRequest): Promise<BaseResponse<IGetFMListParticipantsResponse[]>> => {
    const params = new URLSearchParams();
    params.append('search', body.search ?? '');
    params.append('codUsu', body.codUsu ?? '');
    if (body.codigoFondo) params.append('codigoFondo', body.codigoFondo);
    const query = params.toString();
    return httpClient(`ffmm-saf/listar/listarParticipes${query ? `?${query}` : ''}`, {
        method: "get",
        //body
    });
}

export const getFMListFund = () : Promise<BaseResponse<IGetFMListInvestmentFundsResponse[]>> => {
    return httpClient("ffmm-saf/listar/listarFondos", {
        method: "get",
    });
}

export const calculateRedemption = (body: IRedemptionCalculatorBody) : Promise<BaseResponse<IRedemptionCalculatorResponse>> => {
    return httpClient(`ffmm-saf/calculadora/simularRescate?codigoParticipe=${body.codigoParticipe}&codigoFondo=${body.codigoFondo}&importeNeto=${body.importeNeto}&numeroCuotas=${body.numeroCuotas}`, {
        method: "get",
    });
}