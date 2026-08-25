import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IMutualFundSubscriptionDetails } from "../interfaces/mutual-funds.interface";


export const getInvestmentInfoFondoMutuo = (codReg: string): Promise<BaseResponse<IMutualFundSubscriptionDetails>> => {
    return httpClient(`ffmm-saf/detalles/getDetalleSuscripcion?codReg=${codReg}`, {
        method: "get",
    });
}

