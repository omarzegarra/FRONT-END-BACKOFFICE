export interface ISearchPrecedentRequest {
  tipoDocumento: string;
  numeroDocumento: string;
  nombresApellidos: string;
  descripcionTipoDoc?: string;
  fechaNacimiento?: string;
}
