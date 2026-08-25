export interface SyncResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface ITareaResponse {
  idTarea: number;
  mensaje: string;
}

export interface IProgresoResponse {
  idTarea: number;
  tipo?: string;
  tipoTarea?: string;
  estado: "EN_PROCESO" | "FINALIZADO_OK" | "FINALIZADO_CON_ERRORES" | "FALLIDO" | "PENDIENTE" | "COMPLETADO" | "ERROR";
  porcentaje: number;
  mensaje?: string;
  totalObjetivo?: number;
  totalProcesados?: number;
  totalOk?: number;
  totalError?: number;
  totalElementos?: number;
  procesados?: number;
  exitosos?: number;
  fallidos?: number;
  elementoActual?: string | null;
  fechaInicio: string;
  fechaFin: string | null;
  mensajeError?: string | null;
}

export interface IResumenResponse {
  totalCuentas?: number;
  total?: number;
  identicas: number;
  divergentes?: number;
  nombreDiferente?: number;
  estadoDiferente?: number;
  parciales: number;
  pendientes?: number;
  pendientesDecision?: number;
}

export interface IVariante {
  idVariante: number;
  nombre?: string;
  nombreCuenta?: string;
  estado: string;
  cantidadPatrimonios: number;
  listaPatrimonios?: string;
  esElegida?: boolean;
  sugerida?: boolean;
  esSugerida?: boolean;
}

export interface IPendienteItem {
  idAnalisis: number;
  codigoCuenta: string;
  tipoDivergencia: string;
  totalPatrimonios: number;
  estadoDecision: string;
  variantes: IVariante[];
}

export interface IPendientesResponse {
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
  size: number;
  content: IPendienteItem[];
  number: number;
  numberOfElements: number;
  empty: boolean;
}

export interface DecisionPayload {
  idAnalisis: number;
  idVarianteElegida: number;
  motivo: string;
}

export interface GetPendientesParams {
  page?: number;
  size?: number;
  tipoDivergencia?: string;
}

export type SincronizacionStep = | "idle" | "extraccion" | "extraccion_completada" | "analisis" | "decisiones" | "migracion" | "completado" | "error";

export interface SincronizacionState {
  step: SincronizacionStep;
  progreso: IProgresoResponse | null;
  resumen: IResumenResponse | null;
  pendientes: IPendientesResponse | null;
  error: string | null;
  modalOpen: boolean;
  tipoDivergencia: string;
}