export interface IBusquedaOrdenesRequest {
  codCliente?: number;
  codEmpresa: number;
  codUsuario: number;
  fechaDesde?: string;    // yyyy-MM-dd
  fechaHasta?: string;    // yyyy-MM-dd
  tipoFiltro?: string;    // M | R | S | ''
  firmado?: boolean | null;
}
