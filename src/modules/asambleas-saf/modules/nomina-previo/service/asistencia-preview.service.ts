import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";
import { IAsistenciaPreviewFilterReq, IAsistenciaPreviewResp, IAsistenciaRegistranteSaveReq, IAsistenciaRegSaveResponse, IConvocatoriaResponse} from "../interface/asistencia-prev.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const getAsistenciaPreview = (body: IAsistenciaPreviewFilterReq, page: number, size: number): 
Promise<BaseResponsePaginated<IAsistenciaPreviewResp>> => {

    return httpClient(`saf-asm-monitor/registrant/attendance-preview?page=${page}&size=${size}`, {
        method: "post",
        body
    });
};

export const saveAsistenciaMasivo = (body: IAsistenciaRegistranteSaveReq[]): Promise<BaseResponse<IAsistenciaRegSaveResponse>> => {
    return httpClient(`saf-asm-monitor/registrant/no-zoom/batch`, {
        method: "post",
        body
    });
};

export const getConvocatoriasByYear = (anio: number): Promise<BaseResponse<IConvocatoriaResponse[]>> => {

    return httpClient(`saf-asm-monitor/assembly/convocation/${anio}`, {
        method: "get"
    });
};

export const exportAttendancePrevExcel = (body: IAsistenciaPreviewFilterReq): Promise<{data: Blob; headers: Record<string, string>}> => {

    return httpClient(`saf-asm-monitor/registrant/export-attendance-preview`, {
        method: "post",
        config: {
            responseType: "blob",
        },
        expectedType: "Blob",
        body
    });
};
