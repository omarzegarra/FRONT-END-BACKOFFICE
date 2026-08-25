export interface IRegisterExtraCardRequest {
  registro: string;
  codigoCliente: string;
  empresaActual: string;
  tipoDocumento: string;
  numDocumento: string;
  usuario: string;
  tipoEnvioFirma: string;
  requiereRUT: boolean;
  datosSAF?: {
    fondoMutuos: string;
    fondoInversiones: string;
    vinculacion: string;
    tipoVinculacion: string;
    codigoFuncionario: string;
    perfilInversionista: {
      codigopregunta: string;
      codigorespuesta: string;
    }[];
  };
  datosSAB?: {
    vinculacion: string;
    tipoVinculacion: string;
    codigoFuncionario: string;
    perfilInversionista: {
      codigopregunta: string;
      codigorespuesta: string;
    }[];
    operaciones: {
      id: string;
      estado: boolean;
    }[];
  };
  datosST?: {
    vinculacion: string;
    tipoVinculacion: string;
    codigoFuncionario: string;
  };
  fondos: {
    id: string;
    estado: boolean;
    obs: string;
  }[];
  tieneExcepcion: boolean;
  motivoExcepcion: string;
  descMotivoExcepcion: string;
}
