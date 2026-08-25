export interface IConciliationConfig {
    codIntermediario: string;
    nombreIntermediario: string;
}

export interface IGetConciliationConfigRes {
    fechaConciliacion: string,
    fechaDatosCavali: string,
    usuarioReg: string,
    fechaRegistro: string,
    horaRegistro: string
}

export interface IConciliationConfigReq {
    fechaConciliacion: string,
    fechaInfoIntermediario: string,
    usuario: string
}

export interface IFechaPrevValidaRes {
    fechaConciliacion: string;
    diaPrevHabil: string;
}

export interface IFechaPrevValidFormatted {
    conciliationDate: string;
    prevValidDate: string;
}