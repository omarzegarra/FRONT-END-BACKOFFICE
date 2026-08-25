export interface ICustomerInfoResponse {
  tipoDocumento: string;
  numeroDocumento: string;
  codTipoCliente: number;
  tipoCliente: string;
  nombres: string;
  apellidos: string;
  fechaRegistro: string;
  correo: string;
  codEstado: string;
  descEstado: string;
  tipoCtaCliente: string;
  existeResultado: boolean;
  activoParaMes: boolean;
  tipoPersonaNatual: string | null;
  tipoPersonaJuridica: string;
  tipoPatrimonio: string | null;
  fondoInversion: string;
  fondoMutuos: string;
  nombreCompletoCliente: string;
}
