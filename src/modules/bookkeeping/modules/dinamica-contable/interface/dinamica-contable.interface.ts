export interface GetDinamicaContableParams {
    page: number;
    size: number;
    cuenta?: string;
    nombre?: string;
    dh?: string;
    banco?: string;
}

export interface IDinamicaContableResponse {
    items: IDinamicaContableItem[];
    pagination: {
        page: number;
        size: number;
        totalPages: number;
        totalItems: number;
    }
}

export interface IDinamicaContableItem {
    id: number;
    cuenta: string;
    nombreCuenta: string;
    tipoCuenta: string;
    banco: string;
}

export interface GetDinamicaContableParams {
    page: number;
    size: number;
    cuenta?: string;
    nombre?: string;
    dh?: string;
    banco?: string;
    transacciones?: string;
    moneda?: string;
    patrimonio?: string;
}

export interface IDinamicaContableResponse {
    items: IDinamicaContableItem[];
    pagination: {
        page: number;
        size: number;
        totalPages: number;
        totalItems: number;
    }
}

export interface IDinamicaContableItem {
    id: number;
    cuenta: string;
    nombreCuenta: string;
    tipoCuenta: string;
    banco: string;
}

export interface IDinamicaTransaccionItem {
    trx: number;
    descripcion: string;
    moneda: number;
}

export interface GetDinamicaContableConfiguracionParams {
    patrimonio?: string;
    transacciones?: string;
    moneda?: string;
}

export interface IDinamicaContableConfiguracionResponse {
    patrimonio: string;
    trx: number;
    descripcion: string;
    moneda: number;
    reglas: IDinamicaContableReglaItem[];
}

export interface IDinamicaContableReglaItem {
    cuenta: number | string;
    tipo: string;
    sumaResta: string;
    banco: number | string;
    nombreBanco: string;
    parametro: number | string;
    cuentaBancaria: string;
    moneda?: number;
    descripcionMoneda?: string;
}

export interface IDinamicaTransaccionItem {
    trx: number;
    descripcion: string;
}

export interface IPatrimoniosItem {
    codigo: string;
    nombre: string;
    schema: string;
    estado: string;
    subCodigo: string;
}

export interface IMonedasItem {
    codigo: string;
    descripcion: string;
}

export interface IValidarCuadreRegla {
    cuenta: number | string;
    tipo: string;
    sumaResta: string;
    banco: number | string;
    parametro: number | string;
    cuentaBancaria: string;
    nombreBanco: string;
}

export interface IValidarCuadreRequest {
    patrimonio: string;
    trx: number;
    descripcion: string;
    moneda: number;
    reglas: IValidarCuadreRegla[];
}

export interface IGuardarDinamicaContableConfiguracionRequest {
    patrimonio: string;
    trx: number;
    descripcion: string;
    moneda: number;
    reglas: IValidarCuadreRegla[];
}

export interface IReplicarDinamicaContableTransaccionRequest {
    patrimonioOrigen: string;
    trx: number;
    moneda: number;
    patrimoniosDestino: string[];
}

export interface IReplicarDinamicaDetalleItem {
    patrimonio: string;
    estado: "REPLICADO" | "OMITIDO" | "ERROR" | string;
    mensaje: string;
}

export interface IReplicarDinamicaResultado {
    patrimonioOrigen: string;
    trx: number;
    moneda: number;
    totalDestinos: number;
    replicados: number;
    omitidos: number;
    errores: number;
    detalle: IReplicarDinamicaDetalleItem[];
}

export interface IReplicarDinamicaContableTransaccionResponse {
    success: boolean;
    message: string;
    data: IReplicarDinamicaResultado;
}

export interface TransaccionesFilterRequest {
    codigoTransaccion?: number;
    descripcion?: string;
    moneda?: number;
    libreria?: string;
    offset?: number;
    limit?: number;
}

export interface TodasTransaccionesResponse {
    trx: number;
    descripcion: string;
    moneda: number;
    libreria: string;
}

export interface IReplicarVariasTransaccionesRequest {
    patrimonioOrigen: string;
    patrimonioDestino: string;
    transacciones: { trx: number; moneda: number; }[];
}

export interface IReplicarVariasTransaccionesResponse {
    success: boolean;
    message: string;
}

export interface IEditarTransaccionRequest {
    descripcion: string;
}

export interface IEliminarTransaccionRequest {
    trx: number;
    patrimonio: string;
    moneda: string;
}