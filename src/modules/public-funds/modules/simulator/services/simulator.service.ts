import { BaseResponse } from "@global/global.interface";
import { IGetInvestmentFundResponse, IGetInvFundConfigByDate, IGetInvFundConfigResponse, IGetSimulatorResponse, ISimulatorFilterRequest } from "../interfaces/simulator.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const getListInvestmentFunds = (user: String) : Promise<BaseResponse<IGetInvestmentFundResponse[]>> => {
     return httpClient(`simulador-fund/get-retail-founds?nomUsu=${user}`, {
        method: "get"
    });
}

export const getInvFundConfig = (fundCode: String) : Promise<BaseResponse<IGetInvFundConfigResponse>> => {
     return httpClient(`simulador-fund/get-found-config?codFon=${fundCode}`, {
        method: "get"
    });
}

export const validateClientQuote = (fundCode: String, clientCode: String) : Promise<BaseResponse<boolean>> => {
     return httpClient(`simulador-fund/validate-client?codFon=${fundCode}&codCli=${clientCode}`, {
        method: "get"
    });
}

export const getInvFundByDateConfig = (fundCode: String, invDate: String) : Promise<BaseResponse<IGetInvFundConfigByDate>> => {
     return httpClient(`simulador-fund/get-retail-founds-available-quotas?codigoFondo=${fundCode}&fechaInversion=${invDate}`, {
        method: "get"
    });
}

export const generateSchedule = (body: ISimulatorFilterRequest) : Promise<BaseResponse<IGetSimulatorResponse>> => {
     return httpClient(`simulador-fund/generate-schedule`, {
        method: "post",
        body
    });
}