import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IGetCatalogElementResponse, IGetFuncionariosGenerales, IGetListClientesPaginadoBody, IGetListClientResponse, IGetParticipacionesClienteResponse, IGetSignatoryDataResponse, IPageRequest, IRegisterClienteFirmanteBody, IRegisterClienteMasivoBody } from "../interface/clients.interface";


export const getListClientesCartaPoder = (body: IGetListClientesPaginadoBody, urlParams: IPageRequest): Promise<BaseResponsePaginated<IGetListClientResponse>> => {
    return httpClient(`saf-asambleas/cartas-poder/listar-clientes-paginado?page=${urlParams.page}&size=${urlParams.size}`, {
        method: "post",
        body
    });
}


export const saveClienteFirmante = (body: IRegisterClienteFirmanteBody): Promise<BaseResponse> => {
    return httpClient(`saf-asambleas/cartas-poder/upsert-configuracion-firmante`, {
        method: "post",
        body
    });
}

export const getSubjectCpType = (): Promise<BaseResponse<IGetCatalogElementResponse[]>> => {
    return httpClient(`saf-asambleas/cartas-poder/listar-cp-opciones-generacion`, {
        method: "get",
    });
}

export const getSignatureType = (): Promise<BaseResponse<IGetCatalogElementResponse[]>> => {
    return httpClient(`saf-asambleas/cartas-poder/listar-cp-tipo-firma`, {
        method: "get",
    });
}

export const getSignatoryData = (id: String): Promise<BaseResponse<IGetSignatoryDataResponse>> => {
    return httpClient(`saf-asambleas/cartas-poder/obtener-datos-firmante?id=${id}`, {
        method: "get",
    });
}

export const getParticipacionesCliente = (id: String, fechaCierre: String): Promise<BaseResponse<IGetParticipacionesClienteResponse[]>> => {
    return httpClient(`saf-asambleas/cartas-poder/obtener-participacion-cliente-fondo?id=${id}&fechaCierre=${fechaCierre}`, {
        method: "get",
    });
}

export const getFuncionariosGenerales = (): Promise<BaseResponse<IGetFuncionariosGenerales[]>> => {
    return httpClient(`saf-asambleas/cartas-poder/listar-funcionarios-generales`, {
        method: "get",
    });
}

export const saveClienteFirmanteMasivo = (body: IRegisterClienteMasivoBody): Promise<BaseResponse> => {
    return httpClient(`saf-asambleas/cartas-poder/registrar-cliente-masivo`, {
        method: "post",
        body
    });
}