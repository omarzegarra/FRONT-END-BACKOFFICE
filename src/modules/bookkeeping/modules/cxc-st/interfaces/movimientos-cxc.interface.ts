export interface IMovimientoCxc {
    id: number;
    numDocClt: string;
    nomClt: string;
    numDoc: string;
    dsc: string;
    sldCta: number;
    strSldCta: string;
    strSldMov: string;
    fchReg: string;
    tipMoneda: { id: number; cod: number; dsc: string } | null;
    codMoneda: number;
}

export interface IBuscarMovimientosResponse {
    headers: Record<string, unknown>;
    body: {
        lst: IMovimientoCxc[];
    };
}
