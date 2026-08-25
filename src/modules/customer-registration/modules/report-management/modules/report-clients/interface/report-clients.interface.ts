export interface IReportClientsRequest {
  codigoEmpresa: string | null;
  estado: string | null;
  funcionario: string | null;
  codigoCliente: string | null;
  numeroDocumento: string | null;
  cliente: string | null;
  fechaDesde: string | null;   // formato: dd/MM/yyyy
  fechaHasta: string | null;   // formato: dd/MM/yyyy
}

export interface IReportClientRaw {
  empresa: string;
  estadoDeFicha: string;
  tipoVinculacion: string;
  codigoCliente: string;
  tipoDeDocumento: string;
  numeroDocumento: string;
  nombreCliente: string;
  centroTrabajo: string;
  fechaAprobacion: string;
  tipoPersona: string;
  tipoRegimen: string;
  tipoDeProducto: string;
  inversionistaInstitucional: string;
  pasoRegistroPorBackoffice: string;
  firmoClientePorBackoffice: string;
  tipoRegistro: string;
  firmoApoderado: string;
  fechaRegistro: string;
  usuarioAprobadorFicha: string;
  aprobadoPorBackoffice: string;
  clienteNuevo: string;
  fechaAprobacionSab: string;
  codigoClienteSab: string;
  nombreFuncionario: string;
  nombreAsistente: string;
  tieneExcepcion: string;
  motivoExcepcion: string;
  rut: string;
}

export interface IReportClientRow {
  empresa: string;
  estado: string;
  codigoCliente: string;
  nombreDenominacion: string;
  tipoDocumento: string;
  numeroDocumento: string;
  tipoVinculacion: string;
  rut: string;
  tipoRegimen: string;
  funcionario: string;
}

export interface IReportClientsResponse {
  content: IReportClientRaw[];
  totalPages: number;
  totalElements: number;
}
