import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IBancosItem } from "../interface/bancos.interface";

export const getBancosList = (
    patrimonio: string
): Promise<BaseResponse<IBancosItem[]>> => {
    const query = new URLSearchParams({ patrimonio }).toString();

    return httpClient(
        `/plan-contable-maestro-st/catalogos/bancos?${query}`,
        { method: "get" }
    )
}