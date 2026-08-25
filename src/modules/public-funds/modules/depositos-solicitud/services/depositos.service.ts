import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IGetAccountBankOptionsResponse, IGetDataSubscriptionResponse, IGetFormasPagoOptionsResponse, IGetValidateOperationNumberResponse, IInsertDepositBody, IInsertDepositResponse } from "../interfaces/depositos-solicitud.interface";

export const eliminarDeposito = (codDeposito: string): Promise<BaseResponse> => {
    return httpClient(`fondos-publicos/eliminarDeposito?codigoDeposito=${codDeposito}`, {
        method: "post",
    });
};

export const getDataSubscription = (codRegistro: string): Promise<BaseResponse<IGetDataSubscriptionResponse>> => {
    return httpClient(`fondos-publicos/obtenerDatosSuscripcion?codigoSolicitud=${codRegistro}`, {
        method: "get",
    });
}

export const getAccountBankOptions = (codRegistro: string): Promise<BaseResponse<IGetAccountBankOptionsResponse[]>> => {
    return httpClient(`fondos-publicos/listar/bancos?codigoSolicitud=${codRegistro}`, {
        method: "get",
    });
}

export const getDepositFormOptions = (tipo: string): Promise<BaseResponse<IGetFormasPagoOptionsResponse[]>> => {
    return httpClient(`fondos-publicos/listar/formaPago?tipo=${tipo}`, {
        method: "get",
    });
}

export const getValidateOperationNumber = (operationNumber: string): Promise<BaseResponse<IGetValidateOperationNumberResponse>> => {
    return httpClient(`fondos-publicos/validarNroOperacionUniq?nroOperacion=${operationNumber}`, {
        method: "get",
    });
}

export const insertarDepositoColPropio = (body: IInsertDepositBody): Promise<BaseResponse<IInsertDepositResponse>> => {
    return httpClient("fondos-publicos/colocador-propio/insertarDeposito", {
        method: "post",
        body
    });
};

export const insertarDepositoColTercero = (body: IInsertDepositBody): Promise<BaseResponse<IInsertDepositResponse>> => {
    return httpClient("fondos-publicos/colocador-tercero/insertarDeposito", {
        method: "post",
        body
    });
};


export const insertarDepositFile = (body: FormData): Promise<BaseResponse> => {
    return httpClient("fondos-publicos/subirArchivoDeposito", {
        method: "post",
        body,
        config: {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        },
    });
};