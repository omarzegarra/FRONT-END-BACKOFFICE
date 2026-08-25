export interface IOperationsList {
    id: string;
    estado: boolean;
}

export interface IFundsList {
    id: number;
    estado: boolean;
    obs: string;
}

export interface IInvestorProfile {
  codigopregunta: string;
  codigorespuesta: string;
}

export interface IRegisterOriginFunds {
  registro: string
  codigoEmpresa: string
  codCliente: string
  tipoDocumento: string
  numDocumento: string
  fondos: IFundsList[]
  operaciones: IOperationsList[]
  requiereRUT: boolean
  usuario: string
}

export interface IDatosSAF {
  fondoMutuos: string;
  fondoInversiones: string;
  vinculacion: string;
  tipoVinculacion: string;
  codigoFuncionario: string;
  perfilInversionista: IInvestorProfile[];
}

export interface IDatosSAB {
  vinculacion: string;
  tipoVinculacion: string;
  codigoFuncionario: string;
  perfilInversionista: IInvestorProfile[];
  operaciones: IOperationsList[];
}

export interface IRegisterMultiEmpresa {
  codigoCliente: string;
  empresaActual: string;
  tipoDocumento: string;
  numDocumento: string;
  usuario: string;
  tipoEnvioFirma: string;

  requiereRUT: boolean;

  tieneExcepcion: boolean;
  motivoExcepcion: string;
  descMotivoExcepcion: string;

  fondos: IFundsList[];

  datosSAF: IDatosSAF;
  datosSAB: IDatosSAB;
}