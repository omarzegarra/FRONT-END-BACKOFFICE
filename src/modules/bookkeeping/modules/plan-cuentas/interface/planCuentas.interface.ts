export interface IDetalleCuenta {
    detalle: string;
    titulo: string;
    tipoCuenta: string;
    estadoCuenta: string;
    saldosMensuales: ISaldosMensualesResponse[];
    mesCierre: string;
    cierreMensual: number;
    cierreAnual: number;
}

export interface ISaldosMensualesResponse {
    mes: string;
    saldo: number;
}

export interface GetPlanCuentasParams {
    patrimonio?: string;
    cuenta?: string | null;
    zona?: string | null;
    tipo?: string | null;
    page?: number;
    size?: number;
}

export interface IPlanCuentasResponse {
    items: IPlanCuentasItem[];
    pagination: {
        page: number;
        size: number;
        totalPages: number;
        totalItems: number;
    };
}

export interface IPlanCuentasItem {
    codigoCuenta: string;
    nombre: string;
    tipo: string;
    nivel: number;
    estado: string;
    rubro: number;
    cuenta: number;
    scta: number;
    auxl: number;
    subau1: number;
    subaux: number;
    sact01: number;
    sact02: number;
    sact03: number;
    sact04: number;
    sact05: number;
    sact06: number;
    sact07: number;
    sact08: number;
    sact09: number;
    sact10: number;
    sact11: number;
    sact12: number;
    saldoCierreJunio: number;
    saldoCierreDiciembre: number;
}

export interface GetCuentasContablesParams {
    patrimonio: string;
    q?: string;
    page?: string;
    size?: string;
}

export interface ICuentasContablesResponse {
    items: ICuentasContablesItem[];
    pagination?: {
        page: number;
        size: number;
        totalPages: number;
        totalItems: number;
    };
}

export interface ICuentasContablesItem {
    codigoCuenta: string;
    nombre: string;
    tipo: string;
    sacr01: number;
    sacr02: number;
    sacr03: number;
    sacr04: number;
    sacr05: number;
    sacr06: number;
    sacr07: number;
    sacr08: number;
    sacr09: number;
    sacr10: number;
    sacr11: number;
    sacr12: number;
    saldoCierreJunio: number;
    saldoCierreDiciembre: number;
}

export interface IZonasItem {
    patrimonio: string;
    zona: string;
}

export interface GetPlanCuentaDetalleParams {
    patrimonio: string;
    rubro: number;
    cuenta: number;
    scta: number;
    auxl: number;
    subau1: number;
    subaux: number;
}

export type PlanCuentasReportFormat = "pdf" | "excel";

export type PlanCuentasReportType = | "tipo" | "resumenCuentaMayor" | "planCuentas" | "estructuraJerarquica" | "saldoCero" | "estado" | "saldosMensuales" | "comparativoCierre" | "libroDiario";