export interface FiltrosClientPatrim {
    clientePatrimonio: string;
    ruc: string;
    estado: string;
}

// Respuesta cruda del API
export interface VinCuPatItem {
    ESTADO: number;
    NOM_CLI: string;
    CCLI01: number;
    NDOC01: string;
    NOMEMP: string;
    CODEMP: number;
}

export interface VinCuPatResponse {
    headers: Record<string, unknown>;
    body: {
        lst: VinCuPatItem[];
    };
}

// Modelos para la UI (agrupados)
export interface PatrimonioItem {
    nombrePatrimonio: string;
    tipo: 'Patrimonio';
    estado: string;
}

export interface ClientePatrimonioItem {
    ruc: string;
    nombreCliente: string;
    tipo: 'Cliente';
    numeroPatrimonios: number;
    patrimonios: PatrimonioItem[];
}
