import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IParametrosContablesItem } from "../interface/parametro-contable.interface";

export const getParametrosContablesList = (
    patrimonio: string
): Promise<BaseResponse<IParametrosContablesItem[]>> => {
    const query = new URLSearchParams({ patrimonio }).toString();
    return httpClient(
        `/plan-contable-maestro-st/catalogos/parametros-contables?${query}`,
        { method: "get" }
    );
};