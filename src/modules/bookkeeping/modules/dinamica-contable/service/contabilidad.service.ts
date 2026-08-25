import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { GetCuentasContablesParams, ICuentasContablesResponse } from "../../plan-cuentas/interface/planCuentas.interface";

export const searchCuentasContables = (
    params: GetCuentasContablesParams
): Promise<BaseResponse<ICuentasContablesResponse>> => {

    const query = new URLSearchParams(
        Object.entries({
            patrimonio: params.patrimonio,
            q: params.q,
            page: params.page,
            size: params.size
        }).filter(([_, value]) => value !== undefined && value !== null)
        .map(([key, value]) => [key, String(value)])
    ).toString();

    return httpClient(
        `/plan-contable-maestro-st/contabilidad/plan-cuentas/buscar?${query}`,
        { method: "get" }
    );
};