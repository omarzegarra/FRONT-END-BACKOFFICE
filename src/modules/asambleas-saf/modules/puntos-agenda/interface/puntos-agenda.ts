
export interface IPuntoAgendaResponse {
    id: string;
    desc: string;
    anio: string;
    tipoQuorum: string;
    tipoQuorumDesc: string;
    closeConfig: string;
    derechoSep: string
}

export interface IGetListPuntosAgendaBody {
    anio: string;
    codFondo: string;
}

export interface IPuntoAgendaFormatted {
    id: string;
    description: string;
    year: string;
    quorumType: string;
    quorumTypeDesc: string;
    closeConfig: string;
    derechoSep: string;
}

export interface IGetListFundAssemblyAgendaResponse {
    codFondo: string;
    fondo: string;
}

export interface IRegisterAgendaItemFormBody {
    anio: string;
    tipoQuorum: string;
    descripcion: string;
    closedConfig: string;
    derechoSeparacion: string;
    codFondos: string[];
}

export interface IUpdateAgendaItemFormBody {
    idPuntoAgenda: string;
    anio: string;
    tipoQuorum: string;
    descripcion: string;
    closedConfig: string;
    derechoSeparacion: string;
    codFondos: string[];
}

export interface IGetPuntoAgendaData {
    anio: string;
    tipoQuorum: string;
    descripcion: string;
    codFondos: string[];
    derechoSep: string;
    closedConfig: string;
}   

export interface IGetPuntoAgendaDataFormatted {
    year: string;
    quorumType: string;
    description: string;
    fundCodes: string[];
    derechoSep: string;
    closedConfig: string;
}