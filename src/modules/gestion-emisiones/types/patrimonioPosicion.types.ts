export interface PatrimonioOption {
  value: string;
  label: string;
  codsubg: string;
}

export interface PatrimonioEmisionResponse {
  nemonico: string;
  numeroEmision: number;
  valorNominal: number;
  valorFuturo: number;
  valorActual: number;
  moneda: "PEN" | "USD";
  fest24?: number;
  tipoInstrumento: string;
  fechaEmision: string;
}

export interface PatrimonioInversionistaResponse {
  nroRegistro: number | null;
  codCliente: number | null;
  nombreInversionista: string | null;
  codInversion: string | null;
  valorNominal: number | null;
  valorActual?: number | null;
  valorFuturo?: number | null;
  cantidadValores: number | null;
}

export interface CuponInversionistaResponse {
  ncta01: string;
  cbc301: string;
  mon01: string;
}

export interface RegistrarPagoInversionistaRequest {
  codigoPatrimonio: string;
  numeroEmision?: number;
  nroCuota?: number;
  versionCronograma?: number;
  serieCronograma?: string;
  nemonico: string;
  codCliente: string;
  tipoPago: "CUPON" | "RETENCION";
  /** 1: amortización, 2: interés, 3: cupón completo. */
  componentePago: "1" | "2" | "3";
  moneda: "SOL" | "USD";
  codigoBanco?: string;
  cuenta: string;
  tipoCuenta?: string;
  cantidadValores?: number;
  valorNominal: number;
  tasaRetencion: number;
  montoRetencion: number;
  montoPago: number;
  montoTotal: number;
  codRetencion?: string;
  descripcionRetencion?: string;
  usuario: string;
  fechaPago?: string;
}

export interface DeudaCuotaInversionistaResponse {
  versionCronograma: number;
  serieCronograma: string;
  estadoCronograma: "VIGENTE" | "HISTORICO";
  valoresPendientesAprobacion: boolean;
  bloqueadaPorVersionAnterior: boolean;
  versionPendienteAnterior?: number | null;
  nroCuota: number;
  fechaCuota: string;
  capital: number;
  interes: number;
  totalCuota: number;
  pagadoObligado: number;
  disponibleAmortizacion: number;
  disponibleInteres: number;
  disponibleTotal: number;
  pagoCuponCompletoHabilitado: boolean;
  pagado: number;
  saldoPendiente: number;
  estado: EstadoPago | null;
  tasaRetencion: number;
  retencionTotal: number;
  retencionPagada: number;
  saldoRetencion: number;
  estadoRetencion: EstadoPago | null;
  saldoRetencionAmortizacion: number;
  saldoRetencionInteres: number;
}

export type EstadoPago = "PENDIENTE" | "PARCIAL" | "PAGADO";

export interface EstadoPagoResponse {
  nemonico: string;
  codCliente: string;
  tipo: string;
  estado: EstadoPago;
  montoTotal: number;
  montoPagado: number;
  saldoPendiente: number;
}
