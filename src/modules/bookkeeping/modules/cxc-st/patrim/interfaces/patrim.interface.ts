export interface FiltrosPatrim {
    patrimonio: string;
    ruc: string;
    estado: string;
}

// Respuesta cruda del API
export interface PatrimItem {
    ruc: number;
    estado: number;
    codSubg: number;
    nomEmp: string;
}

export interface PatrimResponse {
    headers: Record<string, unknown>;
    body: {
        lst: PatrimItem[];
    };
}

// Modelo para la UI
export interface PatrimRow {
    codAS400: string;
    ruc: string;
    patrimonio: string;
    estado: string;
    codSubg: number;
}
