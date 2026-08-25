export interface CuentaBancaria {
    codigoCuenta: number;
    numeroCuenta: string;
    codigoBanco: number;
    codigoEmpresa: string;
    nombreEmpresa: string;
    cuentaContable: string;
    tipoCuenta: string;
    cuentaPrometeo: string;
    codigoMoneda: number;
    concilia: string;
    moneda: string;
    saldo: number;
    estado: string;
    banco: string;
    indicadorPrometeo: string;
    fechaActualizacion: string | null;
    codigoTipoCuenta: number;
}

export interface FiltrosBusqueda {
    codigoEmpresa: number | string;
    codigoBanco: number | string;
    estado: string;
}

export interface ResponseCuentasBancarias {
    lista: CuentaBancaria[];
}

export interface SincronizacionResponse {
    success: boolean;
    message: string;
    data?: any;
}

export interface Empresa {
    codemp: number;
    nomemp: string;
    estado: number;
    libreria: string;
    ruc: string;
    libficha: string;
    fempv: string;
    codlib: string;
    codsubg: string;
}

export interface ResponseEmpresas {
    lista: Empresa[];
}

export interface Banco {
    codigoRegistro: number;
    estado: string;
    nomreCortoBanco: string;
    nomreCompletoBanco: string;
}

export interface ResponseBancos {
    lista: Banco[];
}
