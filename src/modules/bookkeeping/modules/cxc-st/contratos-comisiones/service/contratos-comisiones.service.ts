import { BaseResponse } from "@global/global.interface";
import { GetContratosComisionesParams, IClientesItem, IContratosComisionesItem, IContratosComisionesReponse, IConvColocCirplRequest, IConvRefValoresRequest, ICrearPropuestaRequest, IEnviarFirmaRequest } from "../interface/contratos-comisiones.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const getContratosComisionesList = (
    params: GetContratosComisionesParams
): Promise<BaseResponse<IContratosComisionesItem>> => {
    
    const query = new URLSearchParams(
        Object.entries(params)
        .filter(([_, v]) => v === undefined && v !== "")
        .map(([kMaxLength, v]) => [kMaxLength, String(v)])
    ).toString();

    return httpClient(
        `api/propuestas-fiduciarias/v1/propuestas?soloActivas=true`,
        { method: "get" }
    )
}

export const getClientesList = (): Promise<BaseResponse<IClientesItem[]>> => {
    return httpClient (
        ``,
        { method: "get" }
    )
}

export const crearPropuesta = (
    body: ICrearPropuestaRequest
): Promise<IContratosComisionesItem> => {
    return httpClient(
        `api/propuestas-fiduciarias/v1/propuestas`,
        { method: "post", body }
    );
};

export const agregarCrv = (
    idPropuesta: number,
    body: IConvRefValoresRequest
): Promise<BaseResponse<IContratosComisionesItem>> => {
    return httpClient(
        `api/propuestas-fiduciarias/v1/propuestas/${idPropuesta}/crv`,
        { method: "post", body }
    );
};

export const agregarCirpl = (
    idPropuesta: number,
    body: IConvColocCirplRequest
): Promise<BaseResponse<IContratosComisionesItem>> => {
    return httpClient(
        `api/propuestas-fiduciarias/v1/propuestas/${idPropuesta}/cirpl`,
        { method: "post", body }
    );
};

export const enviarFirma = (
    idPropuesta: number,
    body: IEnviarFirmaRequest
): Promise<BaseResponse<IContratosComisionesItem>> => {
    return httpClient(
        `api/propuestas-fiduciarias/v1/propuestas/${idPropuesta}/enviar-firma`,
        { method: "post", body }
    );
};