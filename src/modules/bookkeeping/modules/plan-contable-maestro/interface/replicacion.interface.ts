export interface IReplicacionResponse {
  idTarea: number;
  mensaje: string;
}

export interface IEjecucionReplicacion {
  idEjecucion: number;
  idCuentaMaestra: number;
  fechaEjecucion: string;
  totalObjetivo: number;
  totalOk: number;
  totalError: number;
  mensaje: string;
}

export interface IReplicacionesResponse {
  items: IEjecucionReplicacion[];
  pagination: {
    page: number;
    size: number;
    totalPages: number;
    totalItems: number;
  };
}

export interface IProgresoReplicacion {
  idEjecucion: number;
  porcentaje: number;
  patrimonioActual?: string | null;
  estado: 'PENDIENTE' | 'EN_PROCESO' | 'COMPLETADO' | 'ERROR';
  ok: number;
  error: number;
  omitidos: number;
  totalPatrimonios: number;
  mensaje: string | null;
}

export interface ReplicacionResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface IReplicacionInicioResponse {
  idEjecucion: number;
  mensaje?: string;
}

export interface IUltimaReplicacion {
  idEjecucion: number;
  fecha: string;
  usuario: string;
  cantidadPatrimonios: number;
  ok: number;
  error: number;
  omitidos: number;
  estado: string;
}

export interface IHistorialReplicacion {
  idEjecucion: number;
  fecha: string;
  ok: number;
  error: number;
  omitidos: number;
  usuario: string;
  estado: string;
}

export interface IDetalleReplicacionPatrimonio {
  patrimonio: string;
  estado: string;
  mensaje?: string | null;
}

export interface ReplicacionResponse <T> {
  success: boolean;
  message: string;
  data: T;
}

export interface IReplicacionMasivaPayload {
    ids: number[];
    patrimoniosDestino: string[];
}
export interface IReplicacionMasivaResponse {
  idLote: number;
  totalSolicitado: number;
  totalEncolado: number;
  totalOmitido: number;
  estado: string;
}

export interface IProgresoReplicacionMasiva {
  idLote: number;
  estado: string;
  totalSolicitado: number;
  totalEncolado: number;
  totalProcesado: number;
  totalOk: number;
  totalError: number;
  totalOmitido: number;
  porcentaje: number;
  mensajeError?: string | null;
}

export interface IReplicacionMasivaDetalleItem {
    idDetalle: number;
    idLote: number;
    idCuentaMaestra: number;
    cuenta: string;
    nombreCuenta: string;
    patrimonio: string;
    nombrePatrimonio: string;
    estado: string;
    mensaje?: string | null;
}

export interface IReplicacionPagination {
  page: number;
  size: number;
  totalItems: number;
  totalPages: number;
}

export interface IReplicacionMasivaDetalleResponse {
  items: IReplicacionMasivaDetalleItem[];
  pagination: IReplicacionPagination;
}