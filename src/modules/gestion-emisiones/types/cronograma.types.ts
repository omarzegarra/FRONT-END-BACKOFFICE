export interface CronogramaConsolidadoItem {
  pais: string;
  moneda: string;
  codigoEmisor: string;
  codigoObligado: string;
  nroCuota: number;
  anioCuota: number;
  mesCuota: number;
  diaCuota: number;
  capital: number;
  interes: number;
  total: number;
  tasa: number;
  factor: number;
  saldoCapital: number;
  saldoInteres: number;
  estadoPago: string;
  flagImpuesto: number;
  flagGanancia: number;
  flagVencido: number;
  fechaPagoReal: number;
  nroPago: number;
  interesCobrado: number;
  interesMora: number;
  usuarioRegistro: string;
  anioRegistro: number;
  mesRegistro: number;
  diaRegistro: number;
  horaRegistro: number;
  ultimoEventoComisionAdmin: number;
  ultimoEventoIgv: number;
  ultimoEventoTotalComision: number;
  totalObligacion: number;
  totalComisionBase: number;
  totalIgv: number;
  totalComision: number;
  montoObligacionPagado: number;
  montoComisionPagado: number;
  montoAmortizacionPagado?: number;
  montoInteresPagado?: number;
  saldoObligacionPendiente: number;
  saldoComisionPendiente: number;
  saldoAmortizacionPendiente?: number;
  saldoInteresPendiente?: number;
  estadoTotal: "PAGADO" | "PENDIENTE" | "PARCIAL";
  estadoComision: "PAGADO" | "PENDIENTE" | "PARCIAL";
  estado: "PAGADO" | "PENDIENTE" | "PARCIAL";
  seem: number | null;
  seri: string | null;
  monedaComision?: string;
  fechaUltimoPago?: string;
  historico?: boolean;
}

export interface CronogramaConsolidadoResponse {
  success: boolean;
  data: CronogramaConsolidadoItem[];
  message: string;
  errors?: string[];
}

export interface CronogramaVersion {
  version: number;
  serie: string;
  estado: "VIGENTE" | "HISTORICO";
  fechaInicio: string;
  fechaFin: string;
  cantidadCuotas: number;
}

export interface CronogramaVersionesResponse {
  success: boolean;
  data: CronogramaVersion[];
  message: string;
  errors?: string[];
}

export type TipoPago = "COM" | "TOT" | "OBLG";

export interface RegistrarPagoCuotaRequest {
  nemonico: string;
  nroCuota: number;
  tipoPago: TipoPago;
  montoAmortizacion: number;
  montoInteres: number;
  montoComision: number;
  montoIgv: number;
  montoPagado: number;
  monedaEmision: "SOL" | "USD";
  monedaComision: "SOL" | "USD";
  codigoPatrimonio: string;
  cuentaCargo: string;
  comentario?: string;
  usuario: string;
  seem?: number | null;
  seri?: string | null;
}

export interface CuentaPatrimonio {
  ccta: string;
  tmon: string;
  cbco: string;
}

export interface RegistrarPagoCuotaResponse {
  success: boolean;
  data: null;
  message: string;
  errors?: string[];
}
