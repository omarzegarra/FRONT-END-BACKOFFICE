// Interfaces para el módulo de Convenios

export interface ConvenioItem {
    fideicomitente: string;
    tipoComi: string;
    monto: string;
    estado: string;
    id?: string;
    rawData?: any;
}

export interface ConvenioResponse {
    status: boolean;
    message: string;
    data: ConvenioItem[];
    totalElements?: number;
    totalPages?: number;
    currentPage?: number;
    hasMore?: boolean;
}

export interface ConvenioFiltros {
    estado?: string;
    fechaInicio?: string;
    fechaFin?: string;
    patrimonio?: string;
    numDoc?: string;
    nombrePer?: string;
}

export interface ConvenioSearchBody {
    codEst: string;
    codFide: string;
    maxpage: number;
    mensaje: string;
    nombrePer: string;
    nomfideicomiso: string;
    numDoc: string;
    page: number;
}

export interface ComprobanteItem {
    fecha: string;
    tipoDoc: string;
    nroFactura: string;
    concepto: string;
    monto: string;
    estado: string;
    rawData?: any;
}

export interface ComprobanteSearchBody {
    arrComprobantes: any[];
    codConv: number;
    maxpage: number;
    page: number;
}

export interface PatrimonioOption {
    value: string;
    label: string;
    codemp?: string;
    libreria?: string;
}
