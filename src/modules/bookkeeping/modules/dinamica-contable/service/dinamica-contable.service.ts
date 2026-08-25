import { BaseResponse } from "@global/global.interface";
import { GetDinamicaContableConfiguracionParams, GetDinamicaContableParams, IDinamicaContableConfiguracionResponse, IDinamicaContableResponse, IDinamicaTransaccionItem, IGuardarDinamicaContableConfiguracionRequest, IMonedasItem, IPatrimoniosItem, IReplicarDinamicaContableTransaccionRequest, IReplicarDinamicaContableTransaccionResponse, IReplicarVariasTransaccionesRequest, IReplicarVariasTransaccionesResponse, IValidarCuadreRequest, TodasTransaccionesResponse, TransaccionesFilterRequest } from "../interface/dinamica-contable.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

const getTrxValue = (value?: string) => {
    const raw = String(value ?? "").trim();
    const pipeValue = raw.split("|")[0];
    const hyphenValue = pipeValue.split("-")[0];

    return hyphenValue.trim();
};

export const getPatrimoniosList = (): Promise<BaseResponse<IPatrimoniosItem[]>> => {
    return httpClient(
        `/plan-contable-maestro-st/patrimonios/activos`,
        { method: "get" }
    )
}

export const getMonedaList = (): Promise<BaseResponse<IMonedasItem[]>> => {
    return httpClient(
        `/plan-contable-maestro-st/catalogos/monedas`,
        { method: "get" }
    )
}

export const getDinamicaContableList = (
    params: GetDinamicaContableParams
): Promise<BaseResponse<IDinamicaContableResponse>> => {

    const query = new URLSearchParams(
        Object.entries(params)
            .filter(([_, v]) => v !== undefined && v !== "")
            .map(([k, v]) => [k, String(v)])
    ).toString();

    return httpClient(
        `/plan-contable-maestro-st/cuentas-maestras?${query}`,
        { method: "get" }
    )

}

export const getTransaccionesDinamicaByPatrimonio = (
    patrimonio: string
): Promise<BaseResponse<IDinamicaTransaccionItem[]>> => {
    const query = new URLSearchParams({ patrimonio }).toString();

    return httpClient(
        `/plan-contable-maestro-st/dinamica/transacciones?${query}`,
        { method: "get" }
    );
};

export const getDinamicaContableConfiguracion = (
    params: GetDinamicaContableConfiguracionParams
): Promise<BaseResponse<IDinamicaContableConfiguracionResponse>> => {
    const query = new URLSearchParams(
        Object.entries({
            patrimonio: params.patrimonio,
            trx: getTrxValue(params.transacciones),
            // moneda: params.moneda
        }).filter(([_, value]) => value !== undefined && value !== "")
        .map(([key, value]) => [key, String(value)])
    ).toString();

    return httpClient(
        `/plan-contable-maestro-st/dinamica/configuracion?${query}`,
        { method: "get" }
    );
};

export const validarDinamicaContableConfiguracion = (
    body: IValidarCuadreRequest
): Promise<BaseResponse> => {
    return httpClient(
        `/plan-contable-maestro-st/dinamica/configuracion/validar`,
        {
            method: "post",
            body
        }
    );
};

export const guardarDinamicaContableConfiguracion = (
    body: IGuardarDinamicaContableConfiguracionRequest
): Promise<BaseResponse> => {
    return httpClient(
        `/plan-contable-maestro-st/dinamica/configuracion`,
        {
            method: "post",
            body
        }
    );
};

export const replicarDinamicaContableTransaccion = (
    body: IReplicarDinamicaContableTransaccionRequest
): Promise<IReplicarDinamicaContableTransaccionResponse> => {
    return httpClient(
        `/plan-contable-maestro-st/dinamica/configuracion/replicar`,
        {
            method: "post",
            body
        }
    );
};

export const getTransacciones = (
    filters: TransaccionesFilterRequest
): Promise<BaseResponse<TodasTransaccionesResponse[]>> => {
    const query = new URLSearchParams(
        Object.entries(filters)
            .filter(([_, v]) => v !== undefined && v !== "")
            .map(([k, v]) => [k, String(v)])
    ).toString();

    return httpClient(
        `/plan-contable-maestro-st/dinamica/transacciones/all?${query}`,
        { method: "get" }
    );
};

export const replicarVariasTransacciones = (
    body: IReplicarVariasTransaccionesRequest
): Promise<IReplicarVariasTransaccionesResponse> => {
    return httpClient(
        `/plan-contable-maestro-st/dinamica/configuracion/replicar-batch`,
        {
            method: "post",
            body
        }
    );
};

export const editarTransaccion = (
    trx: number,
    patrimonio: string,
    descripcion: string
): Promise<BaseResponse> => {
    return httpClient(
        `/plan-contable-maestro-st/dinamica/transacciones/${trx}?patrimonio=${patrimonio}`,
        { method: "put", body: { descripcion } }
    );
};

export const eliminarTransaccion = (
    trx: number,
    patrimonio: string,
    moneda: string
): Promise<BaseResponse> => {
    return httpClient(
        `/plan-contable-maestro-st/dinamica/transacciones/${trx}?patrimonio=${patrimonio}&moneda=${moneda}`,
        { method: "delete" }
    );
};

export const eliminarReglaConfiguracion = (params: {
    patrimonio: string;
    trx: number;
    moneda: string;
    cuenta: string;
    tipo: string;
}): Promise<BaseResponse> => {
    const query = new URLSearchParams({
        patrimonio: params.patrimonio,
        trx: String(params.trx),
        moneda: String(params.moneda),
        cuenta: String(params.cuenta),
        tipo: params.tipo
    }).toString();

    return httpClient(
        `/plan-contable-maestro-st/dinamica/configuracion/regla?${query}`,
        { method: "delete" }
    );
};

export const downloadTransaccionesExcel = (
    patrimonio: string
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient(
        `/plan-contable-maestro-st/dinamica/transacciones/excel?patrimonio=${patrimonio}`,
        { method: "get", config: { responseType: "blob" }, expectedType: "Blob" }
    );
};

export const downloadTransaccionesPdf = (
    patrimonio: string
): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient(
        `/plan-contable-maestro-st/dinamica/transacciones/pdf?patrimonio=${patrimonio}`,
        { method: "get", config: { responseType: "blob" }, expectedType: "Blob" }
    );
};