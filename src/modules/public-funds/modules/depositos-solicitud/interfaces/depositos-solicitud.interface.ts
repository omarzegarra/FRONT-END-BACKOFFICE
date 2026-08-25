export interface IGetDataSubscriptionResponse {
    sumaDepositos: string;
    importeSolicitud: [string, string];
}

export interface IGetAccountBankOptionsResponse {
    codigo: string;
    moneda: string;
    cuenta: string;
    nombreCorto: string;
    nombre: string;
}

export interface IGetFormasPagoOptionsResponse {
    codigo: string;
    nombre: string;
}

export interface IGetValidateOperationNumberResponse {
    cantOperaciones: number;
}

export interface IInsertDepositBody {
    codigoDeposito: string;
    codigoSolicitud: string;
    codigoBanco: string;
    nroOperacion: string;
    codigoForma: string;
    importe: string;
    nombreUsuario: string;
    extension: string;
}

export interface IInsertDepositResponse {
    codigoDeposito: string;
}