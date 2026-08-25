export interface IActionSubscriptionBody {
    codReg: string;
    estado: string;
    usuario: string;
}

export interface IDownloadSubscriptionContract {
    tipoDoc: string;
    codReg: string;
}

export interface IDownloadDocFirmado {
    codigoRegistro: string;
    fileExt: string;
    tipoOpe: string;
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

