export interface CronogramaFormData {
    patrimonio: string;
    cliente: string;
    moneda: string;
    monedaObligacion: string;
    numCronograma: string;
    nroBonos: string;
    tipoPorcentaje: string;
    fechaInicio: string;
    porcentaje: string;
    plazo: string;
    montoEmision: string;
    comisionAdministracion: string;
    montoAmortizacion: string;
    periodoInicioAmortizacion: string;
    periodicidad: string;
    opcionFecha: string;
    tipoCronograma: string;
    diaFijo: string;
    opcionInteres: string;
}

export interface CronogramaGenerado extends CronogramaFormData {
    id: string;
    fechaCreacion: string;
}

export interface PatrimonioOption {
    value: string;
    label: string;
    libreria: string;
    nomemp: string;
    codemp: string;
}

export interface ClienteOption {
    value: string;
    label: string;
    customerCode: string;
    customerName: string;
}

// Interfaces para consultar cronogramas
export interface ConsultaCronogramaRequest {
    codigoPatrimonio: number;
    idCronograma: number;
}

export interface CronogramaCabecera {
    id: number;
    codigoPatrimonio: number;
    numeroEmision: number;
    codigoCliente: number;
    tipoMoneda: string;
    tipoMonedaObligacion: string;
    montoEmision: number;
    valorNominal: number;
    cantidadBonos: number;
    numeroPeriodos: number;
    tipo: string;
    porcentaje: number;
    patrimonio?: string;
    nombreCliente?: string;
    ruc?: string;
    fechaInicio?: string;
    estado: number; // 0 = PENDIENTE, 1 = APROBADO
}

export interface CronogramaDetalle {
    periodo: number;
    fecha: string;
    montp: number;
    amortizacion: number;
    interes: number;
    totalObligacion: number;
    comisionAdministracion: number;
    igv: number;
    total: number;
}

export interface ConsultaCronogramaResponse {
    exito: boolean;
    mensaje: string;
    cabecera: CronogramaCabecera;
    detalle: CronogramaDetalle[];
}

export interface ConsultaFormData {
    patrimonio: string;
    idCronograma: string;
}

// Interfaces para simulador de amortización
export interface SimulacionFormData {
    idCronograma?: string;
    montoAmortizacion?: string;
}

export interface DetallePeriodoSimulacion {
    periodo: number;
    fecha: string;
    montp: number;
    amortizacion: number;
    interes: number;
    totalObligacion: number;
    comisionAdministracion: number;
    igv: number;
    total: number;
}

export interface CronogramaSimulacion {
    descripcion: string;
    periodosTotal: number;
    periodosRestantes: number;
    saldoPendiente: number;
    cuotaPromedio: number;
    totalIntereses: number;
    totalAPagar: number;
    ahorroIntereses: number;
    detallePeriodos: DetallePeriodoSimulacion[];
}

export interface SimulacionAmortizacionResponse {
    exito: boolean;
    mensaje: string;
    cronogramaActual: CronogramaSimulacion;
    simulacionReducirPeriodos: CronogramaSimulacion;
    simulacionReducirCuota: CronogramaSimulacion;
}