// Interfaces para el módulo de Clientes

export interface ClienteItem {
    codPer: number;
    numDoc: string;
    label: string; // Concatenación para mostrar
    razon?: string;
    nombre?: string;
    apePat?: string;
    apeMat?: string;
    tipDoc: string;
    estado: string;
    estadoDescripcion: string;
    objTipDoc?: {
        id?: {
            digide?: string;
            codtab?: string;
        };
        descor?: string;
        deslar?: string;
    };
    correos?: string;
    telFijo?: string;
    telCel?: string;
    objEstado?: {
        id?: {
            digide?: string;
            codtab?: string;
        };
        descor?: string;
        deslar?: string;
    };
    rawData?: any;
}

export interface ClientesFiltros {
    estado?: string;
    nombre?: string;
    numDoc?: string;
}

export interface ClientesResponse {
    status: boolean;
    message: string;
    data: ClienteItem[];
    totalElements?: number;
    totalPages?: number;
    currentPage?: number;
    hasMore?: boolean;
}

export interface ClienteSearchBody {
    codEst: string;
    flagCliente: number;
    maxpage: number;
    mensaje: string;
    nombre: string;
    numDoc: string;
    page: number;
}
