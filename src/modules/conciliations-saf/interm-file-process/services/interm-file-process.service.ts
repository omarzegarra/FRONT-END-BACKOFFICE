import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IErrorFile, ILoadedFile } from "../interfaces/interm-file.interface";
import { AsignarCodigosRequest } from "../interfaces/interm-file-actions.interface";

export const listLoadedFiles = (params: Record<string, number>): Promise<BaseResponsePaginated<ILoadedFile>> => {
    const { page = 1, size = 5 } = params;

    return httpClient(`/saf-conciliaciones/listar-archivos-cargados?page=${page}&size=${size}`, {
        method: "get",
    });
};

export const listLoadedErrorFiles = (params: Record<string, number>): Promise<BaseResponsePaginated<IErrorFile>> => {
    const { page = 1, size = 5 } = params;

    return httpClient(`/saf-conciliaciones/listar-errores-carga?page=${page}&size=${size}`, {
        method: "get",
    });
};

export const conciliacionAsignarCodigos = async (body: AsignarCodigosRequest): Promise<BaseResponse> => {
    return httpClient("/saf-conciliaciones/asignar-codigos", {
        method: "post",
        body
    });
};