export interface IActionSubscriptionBody {
    codReg: string;
    estado: string;
    usuario: string;
}

export interface IDownloadSubscriptionContract {
    codReg: string;
}

export interface IDownloadDocFirmado {
    codigoRegistro: string;
    fileExt: string;
}

export interface IBodyUploadSignedDoc {
    body: FormData;
    idOperacion: string;
    ext: string;
    tipoOpe: string;
}

export interface IDowndloadDeposit {
    codDeposito: string;
    codRegistro: string;
    fileExt: string;
}

export interface IActionReturnSubscriptionBody extends IActionSubscriptionBody {
    observacion: string;
}

export interface IReturnSubscriptionRequestBody {
    codReg: string;
    estado: string;
    user: string;
    observacion: string;
}

/** SERVICIO_4 - POST ffmm-saf/insertarSolicitud */
export interface IInsertSubscriptionBody {
    codigoFondo: string;
    codigoParticipe: string;
    codigoApoderado: string;
    importe: string;
    usuarioRegistro: string;
    montoActualizado: number;
    estadoSuscrip: number;
    codRegPadre: string;
    canal: string;
}

export interface IInsertSubscriptionResponse {
    codReg: string;
}

/** SERVICIO_6 - POST ffmm-saf/insertarDeposito (registro del depósito en la devolución digital) */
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

/** SERVICIO_7 - POST ffmm-saf/documentos/subirArchivoDeposito (multipart/form-data) */
export interface IUploadDepositFileParams {
    codigoDeposito: string;
    codigoSolicitud: string;
    file: File;
}

export interface IGetAvailableQuotasResponse {
  bloque: string;
  cuotasDisponibles: string;
  codigoFondo: string;
  tipoOperacion: string;
}