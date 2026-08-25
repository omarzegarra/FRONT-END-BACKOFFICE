export interface IPaginacion {
  pagina: number;
  registrosPorPagina: number;
  totalRegistros: number;
}

export interface ISolicitudListRequest {
  empresaId: number | null;
  clienteId: number | null;
  tipoServicioId: number | null;
  fechaDesde: string;
  fechaHasta: string;
  estado: string | null;
  flagEstado: string;
  paginacion: IPaginacion;
}

export interface ISolicitudGetRequest {
  id: number;
}

export interface ISolicitudDeleteRequest {
  id: number;
}

export interface ISolicitudConfirmarRequest {
  id: number;
  pagos: { name: string; id?: string; url?: string }[];
  usuMod: string;
}

export interface IEmpresasByUsuRequest {
  codusu: string;
  codsubfun: string;
  codapp: string;
}

export interface IClientesRequest {
  empresaId: number | null;
}

export interface IProveedoresRequest {
  empresaId: number | null;
}

export interface ITipoServicioGetRequest {
  id: number;
}

export interface ITipoServicioDeleteRequest {
  id: number;
}

export interface IAprobarComprobanteRequest {
  idSolicitud: number;
  estado: number;
  usuModi: string;
}

export interface IAprobarEntornoComprobanteRequest {
  idEntorno: number | string;
  estado: number;
  usuModi: string;
  empresaId: number | null;
}

export interface IRechazarComprobanteRequest {
  comentario: string;
  usuModi: string;
  documentos: { name: string }[];
}

export interface IPagosMasivosRequest {
  empresaId: number | null;
  proveedorId: number | null;
  bancoId: number | null;
  pagadorId: number | null;
  paginacion: IPaginacion;
  usuCrea: string;
}

export interface IProcesarPagosMasivosRequest {
  idsComprobantes: any[];
  idEmpresa: number | null;
  idPagador: number | null;
  cuentaProcesar: string;
  descCuentaProcesar: string;
  usuCrea: string;
}

export interface IPagosMasivosReporteRequest {
  empresaId: number | null;
  proveedorId: number | null;
  pagadorId: number | null;
  fechaInicio: string;
  fechaFin: string;
  paginacion: IPaginacion;
}

