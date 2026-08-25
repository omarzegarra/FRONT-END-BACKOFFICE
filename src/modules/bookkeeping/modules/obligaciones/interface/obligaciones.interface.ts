export interface IObligacionesResponse {
    content: IObligacionesItem[];
    pageable: Pageable;
    last: boolean;
    totalPages: number;
    totalElements: number;
    size: number;
    number: number;
    sort: any[];
    first: boolean;
    numberOfElements: number;
    empty: boolean;
}

export interface Pageable {
    pageNumber: number;
    pageSize: number;
    sort: any[];
    offset: number;
    paged: boolean;
    unpaged: boolean;
}

export interface IObligacionesItem {
    id: string;
    codigo: string;
    descripcion: string;
    estado: string;
    tipoObligacion: string;
    fechaVencimiento: string;
    monto: number;
    moneda: string;
}

export interface IObligacionesEmpresaResponse {
    headers: any;
    body: IObligacionesEmpresaBody;
    statusCode: string;
    statusCodeValue: number;
}

export interface IObligacionesEmpresaBody {
    lista: IObligacionesEmpresaItem[];
}

export interface IObligacionesEmpresaItem {
    codemp: string;
    nomemp: string;
    estado: string;
    libreria: string;
    ruc: string;
    libficha: string;
    codlib: string;
    selected: boolean;
}

export interface Option {
    value: string;
    label: string;
}

export interface Estado {
    codigo: string;
    descripcion: string;
}

export interface TipoObligacion {
    codigo: string;
    descripcion: string;
}