import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { ICalendarEventDataResponse, IAsambleaDatesResponse, IAsambleaDatesAvisosResponse } from "../interface/main-calendar";

export const getAsambleasFondoDates = (anio: number, mes: number): Promise<BaseResponse<IAsambleaDatesResponse[]>> => {
    return httpClient(`saf-asambleas/listar-por-mes?anio=${anio}&mes=${mes}`, {
        method: "get"
    });
};

export const getAsambleasFondoDatesAvisos = (anio: number, mes: number): Promise<BaseResponse<IAsambleaDatesAvisosResponse[]>> => {
    return httpClient(`saf-asambleas/listar-por-mes-aviso?anio=${anio}&mes=${mes}`, {
        method: "get"
    });
};

export const getCalendarEventData = (anio: number, codFon: number, nConv: number): Promise<BaseResponse<ICalendarEventDataResponse>> => {
    return httpClient(`saf-asambleas/calendario-event-data?anio=${anio}&codFon=${codFon}&conv=${nConv}`, {
        method: "get"
    });
}