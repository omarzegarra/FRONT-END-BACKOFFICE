import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IFondoAbvResp } from "../interface/asambleas-saf.interface";
import { IGetListOfficialsResponse, IGetListParticipantResponse } from "../modules/clientes/interface/clients.interface";

export const getDiasFeriados = (): Promise<BaseResponse<string[]>> => {
    return httpClient(`saf-asambleas/listar-feriados`, {
        method: "get"
    });
};

export const getFondosOpeAlCierre = (anio: number): Promise<BaseResponse<IFondoAbvResp[]>> => {
    
    const params = new URLSearchParams();

    if (anio !== null) params.append("anio", String(anio))
    
    return httpClient(`saf-asambleas/fondos-ope/listar-alcierre?${params}`, {
        method: "get"
    });
};

export const getListParticipants = (codFunc: string, search: string): Promise<BaseResponse<IGetListParticipantResponse[]>> => {
    return httpClient(`saf-asambleas/cartas-poder/listar-participes?codFunc=${codFunc}&search=${search}`, {
        method: "get",
    });
}


export const getListOfficials = (usu: string): Promise<BaseResponse<IGetListOfficialsResponse[]>> => {
    return httpClient(`saf-asambleas/cartas-poder/listar-funcionarios?usu=${usu}`, {
        method: "get",
    });
}