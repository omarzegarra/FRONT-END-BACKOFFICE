export interface ProvisionItem {
    id_proviope?: string;
    fechaRegistro: string;
    cuentaOrigen: string;
    concepto: string;
    moneda: string;
    monto: number;
    documento: string;
    estado: 'Retenido' | 'Pendiente' | 'Liberado' | 'Rechazado' | 'Vencido';
    codigoBanco: number;
    cantidadAprobaciones: number;
    cantidadAprobadores: number;
    totalLiberado: number;
    saldoDisponible: number;
    fechaVencimiento: string;

}

export interface ProvisionFilters {
    desde: string;
    hasta: string;
    estado: string;
    patrimonio: string;
}

export interface ProvisionResponse {
    body: {
        lista: ProvisionItem[];
        totalElements?: number;
        totalPages?: number;
    };
}

export interface PatrimonioOption {
    value: string;
    label: string;
    codemp: string;
    libreria: string;
    nomemp: string;
}

export interface NuevaProvisionForm {
    fechaRegistro: string;
    concepto: string;
    cuentaOrigen: string;
    originador: string;
    moneda: string;
    monto: string;
    archivo?: File | null;
    codigoBanco: number;
    fechaVencimiento: string;
}

export interface ConceptoOption {
    value: string;
    label: string;
}

export interface OriginadorOption {
    value: string;
    label: string;
    fullName?: string;
    numberDocument?: string;
    typeDocument?: string;
    email?: string;
}

export interface CuentaBancariaOption {
    value: string;
    label: string;
    numero?: string;
    banco?: string;
    codigoCuenta?: number;
    tipo?: string;
    moneda?: string;
    monedaNombre?: string;
}
