import { BaseResponse } from "@global/global.interface";
import { IConciliationConfigReq, IFechaPrevValidaRes, IGetConciliationConfigRes } from "../interface/conciliation-config.interface";
import httpClient from "@global/providers/HttpProvider/http.service";

export const saveConcilConfig = (body: IConciliationConfigReq) : Promise<BaseResponse<any>> => {
     return httpClient(`saf-conciliaciones/registrar-fecha-conciliacion`, {
        method: "post",
        body
    });
}

export const getConcilConfig = () : Promise<BaseResponse<IGetConciliationConfigRes>> => {
     return httpClient(`saf-conciliaciones/get-config`, {
        method: "get"
    });
}


export const getFechaPrevValida = (fechaConciliacion: string) : Promise<BaseResponse<IFechaPrevValidaRes>> => {
     return httpClient(`saf-conciliaciones/get-fecha-previa?fechaConciliacion=${fechaConciliacion}`, {
        method: "get"
    });
}

export const getFechasBloqueadas = (): Promise<BaseResponse<string[]>> => {
    return httpClient(`saf-conciliaciones/get-feriados`, {
        method: "get"
    });
}