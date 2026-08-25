export interface IAccountingFideicomisoResponse {
    content: IAccountingFideicomisoItem[];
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

export interface IAccountingFideicomisoItem {
    strIdFide: string;
    libreria: string;
    strNombFidu: string;
    strTipoFide: string;
}


export type IAccountingFideicomisoEmpresaResponse = IAccountingFideicomisoEmpresaItem[];

export interface IAccountingFideicomisoEmpresaItem {
    codemp: string;
    nomemp: string;
    ruc: string;
    libreria: string;
    codsubg: string;
}

export interface Option {
    value: string;
    label: string;
}

export interface Tipo {
    codigo: string;
    descripcion: string;
}