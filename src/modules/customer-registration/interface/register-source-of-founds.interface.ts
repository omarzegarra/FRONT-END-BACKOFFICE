export interface ISourceOfFundsBody {
  registro: string;
  codigoEmpresa: string;
  codCliente: string;
  fondos: {
    id: string;
    estado: boolean;
    obs?: string;
  }[];
  perfilInversionista: {
    codigopregunta: string;
    codigorespuesta: string;
  }[];
  operaciones: {
    id: string;
    estado: boolean;
  }[];
  tipoDocumento: string;
  numDocumento: string;
  tipoEnvioFirma: string;
  requiereRUT: boolean;
  usuario: string;
  tieneExcepcion: boolean;
  motivoExcepcion: string;
  descMotivoExcepcion: string;
}
