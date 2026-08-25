import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";
import { IAsambleaRegFiltersReq, IGetAsistenteListAOptionResp, IRegistrantEmailAsambleaReq, IRegistrantesAsamResp} from "../interface/asistentes.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IAsistenciaRegSaveResponse } from "../../nomina-previo/interface/asistencia-prev.interface";


export const getRegistrantesByConvocatoria = (body: IAsambleaRegFiltersReq, page: number, size: number): 
    Promise<BaseResponsePaginated<IRegistrantesAsamResp>> => {

    return httpClient(`saf-asm-monitor/registrant?page=${page}&size=${size}`, {
        method: "post",
        body
    });
};

export const registerToWebinarMasivo = (registrantIds: number[]): Promise<BaseResponse<IAsistenciaRegSaveResponse[]>> => {
    return httpClient(`saf-asm-monitor/registrant/sync-zoom/batch`, {
        method: "put",
        body: registrantIds
    });
};

export const sendEmailAsambleaMasivo = (body: IRegistrantEmailAsambleaReq[], convocationId: number): Promise<BaseResponse<String>> => {
    return httpClient(`saf-asm-monitor/registrant/send-invitation?convocationId=${convocationId}`, {
        method: "post",
        body
    });
};

export const getAsistentesByConvocatoria = (convocationId: string): Promise<BaseResponse<IGetAsistenteListAOptionResp[]>> => {
    return httpClient(`saf-asm-monitor/registrant/attendance-search/${convocationId}`, {
        method: "post"
    });
};
