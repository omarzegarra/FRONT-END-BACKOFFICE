import { BaseResponse } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IGetAccountBankOptionsResponse, IGetDataSubscriptionResponse, IGetFormasPagoOptionsResponse, IGetValidateOperationNumberResponse, IInsertDepositBody, IInsertDepositResponse } from "../interfaces/depositos-solicitud.interface";

export const eliminarDeposito = (codDeposito: string): Promise<BaseResponse> => {
    return httpClient(`ffmm-saf/eliminarDeposito?codigoDeposito=${codDeposito}`, {
        method: "post",
    });
};

export const getDataSubscription = (codRegistro: string): Promise<BaseResponse<IGetDataSubscriptionResponse>> => {
    return httpClient(`ffmm-saf/obtenerDatosSuscripcion?codigoSolicitud=${codRegistro}`, {
        method: "get",
    });
}

export const getAccountBankOptions = (codRegistro: string): Promise<BaseResponse<IGetAccountBankOptionsResponse[]>> => {
    return httpClient(`ffmm-saf/listar/listarBancos?codigoSolicitud=${codRegistro}`, {
        method: "get",
    });
}

export const getDepositFormOptions = (tipo: string): Promise<BaseResponse<IGetFormasPagoOptionsResponse[]>> => {
    return httpClient(`ffmm-saf/listar/listarFormaPago?tipo=${tipo}`, {
        method: "get",
    });
}

export const getValidateOperationNumber = (operationNumber: string): Promise<BaseResponse<IGetValidateOperationNumberResponse>> => {
    return httpClient(`ffmm-saf/validarNroOperacionUniq?nroOperacion=${operationNumber}`, {
        method: "get",
    });
}

export const insertarDepositoColPropio = (body: IInsertDepositBody): Promise<BaseResponse<IInsertDepositResponse>> => {
    return httpClient("ffmm-saf/insertarDeposito", {
        method: "post",
        body
    });
};

export const insertarDepositFile = (body: FormData): Promise<BaseResponse> => {
    return httpClient("ffmm-saf/documentos/subirArchivoDeposito", {
        method: "post",
        body,
        config: {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        },
    });
};