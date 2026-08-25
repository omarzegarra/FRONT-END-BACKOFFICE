export interface PatrimonioItem {
    codlib: string;
    nomemp: string;
    codemp: string;
}

export interface PatrimonioResponse {
    codlib: string;
    nomemp: string;
    codemp: string;
}

export interface EmisionItem {
    codEmision: string;
    numValores: number;
    valorCupon: number;
    montoEmitido: number;
    nominalPagar: number;
    fechaEmision: string;
    fechaVencimiento: string;
    tasaCupon: number;
    tipo: number;
    origen: string;
    codPais: string;
    codMone: string;
    codEmi: string;
    codInve: string;
}

export interface EmisionesRequest {
    idfide: string;
    pageSize: number;
    pageNumber: number;
    orderColumn: string;
    orderDirection: string;
}

export interface EmisionesResponse {
    status: boolean;
    message: string;
    data: {
        content: EmisionItem[];
        totalElements: number;
        pageNumber: number;
        pageSize: number;
    };
}

export interface CronogramaRequest {
    codPais: string;
    codMone: string;
    codEmi: string;
    codInve: string;
    origen: string;
}

export interface CronogramaItem {
    // Datos de la emisión
    name?: string;
    valorIcp?: string;
    tasaCupon?: number;
    valorCupon?: number;
    fechaEmision?: string;
    fechaVencimientoEmision?: string;
    numCupones?: number;
    monEmision?: number;
    simbMoneda?: string;
    desMoneda?: string;
    
    // Datos del detalle de cuotas
    numCuota?: number;
    fechaVencimiento?: string;
    montoAmortizacion?: number;
    montoInteres?: number;
    montoCuota?: number;
    estado?: string;
    subComision?: number;
    igv?: number;
    totalComision?: number;
}

export interface CronogramaResponse {
    status: boolean;
    message: string;
    data: {
        name: string;
        valorIcp: string;
        tasaCupon: number;
        valorCupon: number;
        fechaEmision: string;
        fechaVencimiento: string;
        numCupones: number;
        monEmision: number;
        simbMoneda: string;
        desMoneda: string;
        detail: CronogramaDetailItem[];
    };
}

export interface CronogramaDetailItem {
    numCuota: number;
    fechaVencimiento: string;
    montoAmortizacion: number;
    montoInteres: number;
    montoCuota: number;
    estado: string;
    subComision: number;
    igv: number;
    totalComision: number;
}

// Interface para el detalle del patrimonio consolidado
export interface DetallePatrimonioItem {
    nomCli: string;
    nroCupones: number;
    codCli: string;
    monPagar: number;
    moneda: string;
    porcentaje: number;
}

export interface DetallePatrimonioResponse {
    status: boolean;
    message: string;
    data: DetallePatrimonioItem[];
}

export interface DetallePatrimonioWebRequest {
    codPatrim: string;
    codInve: string;
}