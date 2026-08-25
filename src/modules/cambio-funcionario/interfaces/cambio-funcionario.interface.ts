export interface IClienteCambioFuncionario {
  codigoCorporativo: number;
  codigoCliente: number;
  nombreCliente: string;
  tipoCliente: string;
  codigoFuncionario: number;
  nombreFuncionario: string;
}

export interface IListarClientesRequest {
  codemp: number;
  codigoCliente?: number | null;
  nroDocumento?: string | null;
  nombres?: string | null;
  pagina?: number;
  limite?: number;
}

export interface IListarClientesResponseData {
  data: IClienteCambioFuncionario[];
  totalRegistros: number;
  totalPaginas: number;
  paginaActual: number;
}

export interface ISolicitarCambioRequest {
  codemp: number;
  codigoNuevoFuncionario: number;
  codigosCorporativo: number[];
}

export interface ISolicitarCambioResponse {
  mensaje: string;
  correo: string;
  cantidadClientes: string;
}

export interface IConfirmarCambioRequest {
  codemp: number;
  codigoOtp: string;
}

export interface IConfirmarCambioResponse {
  resultado: string;
  mensaje: string;
  clientesActualizados: number;
}
