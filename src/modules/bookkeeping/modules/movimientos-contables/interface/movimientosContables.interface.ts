export interface GetMovimientosContablesParams {
    patrimonio?: string;
    anio?: string;
    mes?: string;
    dia?: string;
    comprobante?: string;
    transacciones?: string;
    page?: number;
    size?: number;
}

export interface IMovimientosContablesResponse {
    items: IMovimientosContablesItem[];
    pagination: {
        page: number;
        size: number;
        totalPages: number;
        totalItems: number;
    };
}

export interface IMovimientosContablesItem {
    comprobante: number;
    contador: number;
    cuentaContable: string;
    nombreCuenta: string | null;
    monto: number;
    debitoCredito: string;
    tipoCambio: number;
    montoME: number;
    descripcion: string;
    referencia: number;
    ano: number;
    mes: number;
    dia: number;
    usuario: string;
}

export interface GetMovimientoContableDetalleParams {
    patrimonio: string;
    contador: number;
}

export type IMovimientoContableDetalleResponse = IMovimientosContablesItem[];

export interface EjecutarMotorContableRequest {
    patrimonio: string;
    trxCodigo: number;
    trxNombre: string;
    moneda: number;
    monto?: number;
    referencia: number;
    descripcion: string;
    tipoCambio: number;
    // comprobante: number;
    fechaIngreso?: string;
    detalles?: IRegistrarDetalleItem[];
}

export interface EjecutarMotorContableResponse {
    numberComprobante: number;
    lineasGeneradas: number;
    estado: string;
}

export interface IMovimientoSeleccionado {
    comprobante: number;
    contador: number;
}

export interface SincronizarSconf52Request {
    patrimonio: string;
    ano: number;
    mes: number;
    movimientos?: IMovimientoSeleccionado[];
}

export interface ResultadoSincronizacionResponse {
    patrimonio: string;
    registrosEnSconf02: number;
    registrosEnSconf52: number;
    registrosInsertados: number;
    estado: string;
    mensaje: string;
}

export interface ActualizarMovimientoRequest {
    patrimonio: string;
    comprobante: number;
    contador: number;
    cuentaContable: string;
    descripcion: string;
    dia: number;
    mes: number;
    ano: number;
    moneda?: number;
    tipoCambio?: number;
}

export interface ResultadoActualizacionResponse {
    patrimonio: string;
    comprobante: number;
    contador: number;
    actualizadoEnSconf02: boolean;
    actualizadoEnSconf52: boolean;
    estado: string;
    mensaje: string;
}

export interface IRegistrarDetalleItem {
    cuenta: string;
    tipo: string;
    monto: number;
    moneda?: number;
}

export interface ReferenciaContableResponse {
    referencia: number;
}

export interface AsientoEliminar {
    comprobante: number;
    referencia: number;
    fecha: string; // "YYYY-MM-DD"
}

export interface EliminarMovimientoRequest {
    patrimonio: string;
    asientos: AsientoEliminar[];
}