import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";
import { IAsambleaBasicInfo, IAsambleaEstadoF, IAsambleaFiltersReq, IAsambleaLogResp, IAsambleaViewResp, IMiembroCDV, IQuorumBaseResp } from "../interface/setup-asamblea.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const getFondosConAsambleas = (body: IAsambleaFiltersReq, page: number, size: number): Promise<BaseResponsePaginated<IAsambleaViewResp>> => {
    return httpClient(`saf-asambleas/listar-con-fondos?page=${page}&size=${size}`, {
        method: "post",
        body
    });
};

export const validarCargaMasivaAsamblea = (body: FormData): Promise<BaseResponse<IAsambleaLogResp[]>> => {
    return httpClient(`saf-asambleas/validar-xls`, {
        method: "post",
        body,
        config: {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        }
    });
};

export const saveCargaMasivaAsamblea = (body: IAsambleaBasicInfo[]): Promise<BaseResponse<Number>> => {
    return httpClient(`saf-asambleas/cargar-xls`, {
        method: "post",
        body
    });
};

export const getMiembrosCDVporFondo = (codFon: number): Promise<BaseResponse<IMiembroCDV[]>> => {
    return httpClient(`saf-asambleas/fondos-ope/listar-cdv?codFon=${codFon}`, {
        method: "get"
    });
};

export const saveAsamblea = (body: IAsambleaBasicInfo): Promise<BaseResponse<IAsambleaBasicInfo>> => {
    return httpClient(`saf-asambleas/crear`, {
        method: "post",
        body
    });
};

export const exportAsambleaXls = (body: IAsambleaFiltersReq): Promise<{data: Blob; headers: Record<string, string>}> => {

    return httpClient(`saf-asambleas/exportar-xls`, {
        method: "post",
        config: {
            responseType: "blob",
        },
        expectedType: "Blob",
        body
    });
};

export const updateAsamblea = (body: IAsambleaBasicInfo): Promise<BaseResponse<IAsambleaBasicInfo>> => {
    return httpClient(`saf-asambleas/update`, {
        method: "put",
        body
    });
};

export const downloadTemplateXls = (fileName: String): Promise<{data: Blob; headers: Record<string, string>}> => {
    return httpClient(`saf-asambleas/descargar-formato?fileName=${fileName}`, {
        method: "get",
        config: {
            responseType: "blob",
        },
        expectedType: "Blob"
    });
};

export const finalizarAsamblea = (req: IAsambleaEstadoF): Promise<BaseResponse<Boolean>> => {

    return httpClient(`saf-asambleas/finalizar?anio=${req.anio}&codFon=${req.codFon}&estado=${req.estado}&nroConvFinal=${req.nroConvFinal}`, {
        method: "post"
    });
};

export const getQuorumBase = (): Promise<BaseResponse<IQuorumBaseResp[]>> => {

    return httpClient(`saf-asambleas/quorum/porc_base`, {
        method: "get"
    });
};