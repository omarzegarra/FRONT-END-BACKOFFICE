export interface IRegisterPersonalDataBody {
  registro: string;
  codigoCliente: string | null;
  apellidoPat: string;
  apellidoMat: string;
  nombres: string;
  tipoDocumento: string;
  nroDocumento: string;
  codigoEmpresa: string;
  funcionario: string;
  codigoTipoCuentaCliente: string;
  fondoMutuos: string;
  fondoInversiones: string;
  porcentajeParticipacion: string;
  principal: string;
  efectosTributarios: string;
  envioFicha: string;
  modalidadColocacion: string;
  vinculacion: string;
  tipoVinculacion: string;
  nroRuc: string;
  acptPdpr: boolean;
  aceptaPd: boolean;
  codigoUsuario: number;
  usuario: string;
}

export interface IResponseCustomerCode {
  codCliente: number;
}
