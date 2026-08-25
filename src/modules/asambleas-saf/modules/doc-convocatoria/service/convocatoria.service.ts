import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";
import { IAsambleaKeyReq, IDocConvocatoriaResp, IDocConvPublicarReq, IGestionConvFilterReq, IGestionConvocatoriaResp, ISendConvocatoriaReq } from "../interface/convocatoria.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const getGestionConvocatoria = (page: number, size: number, body: IGestionConvFilterReq): Promise<BaseResponsePaginated<IGestionConvocatoriaResp>> => {

    return httpClient(`saf-asambleas/gestion-docs/convocatoria?page=${page}&size=${size}`, {
        method: "post",
        body
    });
};

export const generateDocsBaseConvMasivo = (body: IAsambleaKeyReq[]): Promise<BaseResponse<string>> => {

    return httpClient(`saf-asambleas/gestion-docs/convocatoria/gen-masivo-docsbase`, {
        method: "post",
        body
    });
};

export const uploadDocumentConvocatoria = (body: FormData): Promise<BaseResponse<IDocConvocatoriaResp>> => {
    return httpClient(`saf-asambleas/gestion-docs/convocatoria/add-document`, {
        method: "post",
        body,
        config: {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        }
    });
};

export const downloadDocumentConvocatoria = (fileName: string): Promise<{data: Blob; headers: Record<string, string>}> => {

    return httpClient(`saf-asambleas/gestion-docs/convocatoria/download-file?fileName=${fileName}`, {
        method: "get",
        config: {
            responseType: "blob",
        },
        expectedType: "Blob"
    });
};

export const getFechasAvisoConv = (anio: string): Promise<BaseResponse<string[]>> => {

    return httpClient(`saf-asambleas/gestion-docs/convocatoria/get-fecha-aviso?anio=${anio}`, {
        method: "get"
    });
};


export const publicarDocsExtranetMasivo = (body: IDocConvPublicarReq[]): Promise<BaseResponse<string>> => {

    return httpClient(`saf-asambleas/gestion-docs/convocatoria/publicar-estinv-masivo`, {
        method: "post",
        body
    });
};

export const enviarCorreoConvMasivo = (body: ISendConvocatoriaReq[], fechaConv: string): Promise<BaseResponse<string>> => {

    return httpClient(`saf-asambleas/gestion-docs/convocatoria/send-email-masivo?fechaConv=${fechaConv}`, {
        method: "post",
        body
    });
};