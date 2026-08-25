export interface IAsambleaDatesResponse {
    anio: number;
    codFon: number;
    nomFon: string;
    fecAviso: string;   // "YYYY-MM-DD"
    fconv: string;     // "YYYY-MM-DD HH:mm"
    nroConv: number;
}

export interface IAsambleaDatesFormatted {
    year: number;
    codFon: number;
    fundName: string;
    noticeDate: Date;
    meetingDate: string;
    meetingNumber: number;
}


export interface ICalendarEventDataResponse {
    nombreFondo: string;
    fechaConvocatoria: string; // "YYYY-MM-DD HH:mm"
    codTipoQuorum: string;
    tipoQuorum: string;
    baseOperativa: string;
    miembroCdv: string;
    fechaCierre: string; // "YYYY-MM-DD HH:mm"
    porcQuorum: number;
    estado: string;
    estadoDesc: string;
    codFondo: string
}

export interface ICalendarEventData {
    fundName: string;
    callDate: string;
    callHour: string;
    quorumCode: string;
    quorumType: string;
    operatingBase: string;
    cdvMember: string;
    closingDate: string;
    quorumPercentage: number;
    status: string;
    statusDescription: string;
    fundCode: string
}

export interface IAsambleaDatesAvisosResponse {
    codFondo: number;
    nombreFondo: string;
    fechaAviso: string;
}

export interface IAsambleaDatesAvisosFormatted {
    codFon: number;
    fundName: string;
    noticeDate: string;
}
