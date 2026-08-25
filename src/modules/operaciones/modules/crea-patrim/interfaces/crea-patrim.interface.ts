export interface ClienteItem {
    codigoCliente: string;
    ruc: string;
    nombreCompleto: string;
    cbvl: string;
}

export interface ConsultaRucInnerData {
    nombre_o_razon_social: string;
    ruc: string;
    estado: string;
    condicion: string;
}

export interface ConsultaRucData {
    success: boolean;
    data: ConsultaRucInnerData;
}

export interface ConsultaRucResponse {
    success: boolean;
    message: string;
    data: ConsultaRucData;
}

export interface ClientesResponse {
    success: boolean;
    message: string;
    data: ClienteItem[];
}

export interface ClienteSabResponse {
    success: boolean;
    message: string;
    data: { cclie06: string } | null;
}

export interface CrearPatrimFormData {
    ruc: string;
    nombrePatrimonio: string;
    periodo: string;
    codigoCliente: string;
    patrimonioModelo: string;
}

export interface CrearPatrimonioBody {
    nomCompleto: string;
    fecha: string;
    usuario: string;
    patCopia: string;
    mes: string;
    anio: string;
    nomCorto: string;
    codCliente: string;
}

export interface PatrimonioApiResponse {
    success: boolean;
    message: string;
}

export interface PatrimonioListItem {
    codemp: number;
    nomemp: string;
    fechreg: string;
    usureg: string;
    libreria: string;
    ruc: string;
    codsubg: string;
}

export interface PatrimoniosListResponse {
    success: boolean;
    message: string;
    data: PatrimonioListItem[];
}
