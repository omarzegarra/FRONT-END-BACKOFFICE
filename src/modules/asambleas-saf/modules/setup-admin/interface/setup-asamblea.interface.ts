export interface IPaginationParams {
    page?: number,
    size?: number
}

export interface IAsambleaFiltersReq {
    anio: number,
    codFon: number,
    fAsamblea: string
}

export interface IAsambleaViewResp {
    anio: number,
    codFon: number,
    nomFon: string,
    fechaAvisoC: string,
    nomMCdv1: string,
    nomMCdv2: string,
    tipQuorum: string,
    baseOpe1: string,
    baseOpe2: string,
    fechaAsamblea1: string,
    fechaAsamblea2: string,
    fechaUltimoCierre: string,
    quorumAlCierre: string,
    estado: string,
    estDesc: string,
    codCdv1: string,
    codCdv2: string,
    convFinal: number
}

export interface IAsambleaBasicInfo {
    codFon: number,
    anio: number,
    fechaAvisoConv: string,
    fecAsamb1: string,
    fecAsamb2: string,
    miembroCdv1: string,
    miembroCdv2: string,
    nroConvFinal?: string,
    estado?: string
}

export interface IAsambleaLogResp {
    asambleaDto: IAsambleaBasicInfo,
    esCorrecto: boolean,
    observaciones: string,
    nroRegistro: number
}

export interface IMiembroCDV {
    codigo: string,
    nombreCompleto: string
}

export interface IAsambleaEstadoF {
    anio: number,
    codFon: number,
    estado: number,
    nroConvFinal: number
}

export interface IQuorumBaseResp {
    tipoQuorumId: string,
    tipoQuorum: string,
    nroConv: string,
    baseLegal: string,
    baseOpe: string
}