export interface IMovimientoCxc {
    id: number;
    numDocClt: string;
    nomClt: string;
    numDoc: string;
    dsc: string;
    sldMov?: number;
    sldCta: number;
    strSldCta: string;
    strSldMov: string;
    fchReg: string;
    est?: number;
    estado?: string;
    estadoPago?: string;
    status?: string;
    tipMoneda: { id: number; cod: number; dsc: string } | null;
    codMoneda: number;
}

export interface IBuscarMovimientosResponse {
    status?: boolean;
    data?: IMovimientoCxc[];
    lst?: IMovimientoCxc[];
    headers?: Record<string, unknown>;
    body?: {
        lst: IMovimientoCxc[];
    };
}

export interface IPagarComisionesBody {
    libreria: string;
    codEmpCargo: number;
    codEmpDestino: number;
    moneda: number;
    codigoCuentaCargo: number;
    codigoCuentaDestino: number;
    monto: number;
    movimientoIds: number[];
    usuario: string;
}

export interface IPagarComisionesResponse {
    body?: {
        msg?: string;
        objeto?: {
            movimientosPagados?: number;
            montoPagado?: number;
        };
    };
    statusCodeValue?: number;
    statusCode?: string;
}
