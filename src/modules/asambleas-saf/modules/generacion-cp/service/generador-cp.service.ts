import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";
import { ICartaPoderDto, ICartaPoderKeyDto, IGenCartaPoderResp, IGenCPoderFiltersReq, IGenerateCPResp } from "../interface/generador-cp.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IGetCatalogElementResponse, IGetLoteSignCPResponse, IGetUserSignerInfoResponse } from "../../clientes/interface/clients.interface";

export const getClienteCartaPoder = (body: IGenCPoderFiltersReq, user: string, page: number, size: number): Promise<BaseResponsePaginated<IGenCartaPoderResp>> => {
    
    return httpClient(`saf-asambleas/cartas-poder/listar-clientes-cpoder?page=${page}&size=${size}&user=${user}`, {
        method: "post",
        body
    });
};

export const generateCartaPoder = (body: IGenCartaPoderResp): Promise<BaseResponse<IGenerateCPResp>> => {
    return httpClient(`saf-asambleas/cartas-poder/generate`, {
        method: "post",
        body
    });
};

export const generateCPMasivo = (body: IGenCartaPoderResp[]): Promise<BaseResponse<String>> => {
    return httpClient(`saf-asambleas/cartas-poder/generate-masivo`, {
        method: "post",
        body
    });
};

export const downloadCPGenerado = (fileName: String): Promise<{data: Blob; headers: Record<string, string>}> => {

    return httpClient(`saf-asambleas/cartas-poder/download-cp-generado?fileName=${fileName}`, {
        method: "get",
        config: {
            responseType: "blob",
        },
        expectedType: "Blob"
    });
};

export const sendSignatureCP = (body: IGenCartaPoderResp): Promise<BaseResponse<ICartaPoderDto>> => {
    return httpClient(`saf-asambleas/cartas-poder/enviar-firma`, {
        method: "post",
        body
    });
};

export const sendSignatureCPMassive = (body: IGenCartaPoderResp[], user: string): Promise<BaseResponse<String>> => {
    return httpClient(`saf-asambleas/cartas-poder/enviar-firma-masivo?user=${user}`, {
        method: "post",
        body
    });
};

export const uploadSignedCPoder = (body: FormData): Promise<BaseResponse<ICartaPoderDto>> => {
    return httpClient(`saf-asambleas/cartas-poder/upload-signedcp`, {
        method: "post",
        body,
        config: {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        }
    });
};

export const downloadSignedCP = (fileName: string, codFondo: string): Promise<{data: Blob; headers: Record<string, string>}> => {

    return httpClient(`saf-asambleas/cartas-poder/download-cp-signed?fileName=${fileName}&codFondo=${codFondo}`, {
        method: "get",
        config: {
            responseType: "blob",
        },
        expectedType: "Blob"
    });
};

export const exportCPoderExcel = (body: IGenCPoderFiltersReq): Promise<{data: Blob; headers: Record<string, string>}> => {

    return httpClient(`saf-asambleas/cartas-poder/exportar-xls`, {
        method: "post",
        config: {
            responseType: "blob",
        },
        expectedType: "Blob",
        body
    });
};

export const getStatesCP = (): Promise<BaseResponse<IGetCatalogElementResponse[]>> => {

    return httpClient(`saf-asambleas/cartas-poder/listar-cp-estados`, {
        method: "get"
    });
};

export const getUserSignerInfo = (contractId: string): Promise<BaseResponse<IGetUserSignerInfoResponse[]>> => {

    return httpClient(`saf-asambleas/cartas-poder/obtener-contrato-info/` + contractId, {
        method: "get"
    });
};

export const updateCalQuorumPoder = (body: ICartaPoderKeyDto, enableCalQuo: string): Promise<BaseResponse<string>> => {

    return httpClient(`saf-asambleas/cartas-poder/actualizar-calculo-cp/` + enableCalQuo, {
        method: "put",
        body
    });
};

export const verifyColaboradorSAF = (user: string): Promise<BaseResponse<String>> => {

    return httpClient(`saf-asambleas/fondos-ope/verify-colaborador-saf/` + user, {
        method: "get"
    });
};

export const getLastLoteSignCPByUser = (user: string): Promise<BaseResponse<IGetLoteSignCPResponse>> => {

    return httpClient(`saf-asambleas/cartas-poder/obtener-lotecp?user=` + user, {
        method: "get"
    });
};