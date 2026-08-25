import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IGetListFundAssemblyAgendaResponse, IGetPuntoAgendaData, IPuntoAgendaResponse, IRegisterAgendaItemFormBody, IUpdateAgendaItemFormBody } from "../interface/puntos-agenda";

export const listPuntosAgenda = (anio: string, codFondo: string): Promise<BaseResponse<IPuntoAgendaResponse[]>> => {
    return httpClient(`saf-asambleas/listar-puntos-agenda?anio=${anio}&codFondo=${codFondo}`, {
        method: "get"
    });
};


export const getListFundAssemblyAgenda = (year: string, search: string): Promise<BaseResponse<IGetListFundAssemblyAgendaResponse[]>> => {
    return httpClient(`saf-asambleas/listar-fondos-con-puntos-agenda?anio=${year}&search=${search}`, {
        method: "get",
    });
}


export const savePuntoAgenda = (body: IRegisterAgendaItemFormBody): Promise<BaseResponse> => {
    return httpClient(`saf-asambleas/upsert-puntos-agenda`, {
        method: "post",
        body
    });
};

export const updatePuntoAgenda = (body: IUpdateAgendaItemFormBody): Promise<BaseResponse> => {
    return httpClient(`saf-asambleas/upsert-puntos-agenda`, {
        method: "post",
        body
    });
};


export const getListConfiguredFunds = (anio: string, search: string): Promise<BaseResponse<IGetListFundAssemblyAgendaResponse[]>> => {
    return httpClient(`saf-asambleas/listar-fondos-configurados?anio=${anio}&search=${search}`, {
        method: "get",
    });
}

export const getPuntoAgendaData = (id: string): Promise<BaseResponse<IGetPuntoAgendaData>> => {
    return httpClient(`saf-asambleas/get-punto-agenda?id=${id}`, {
        method: "get",
    });
}

export const eliminarPuntoAgenda = (id: string): Promise<BaseResponse> => {
    return httpClient(`saf-asambleas/eliminar-punto-agenda?id=${id}`, {
        method: "delete",
    });
};

export const exportAgendaExcel = (anio: string): Promise<{data: Blob; headers: Record<string, string>}> => {
    return httpClient(`saf-asambleas/export-agenda-info?anio=${anio}`, {
        method: "get",
        expectedType: "Blob",
        config: {
            responseType: "blob"
        }
    });
}