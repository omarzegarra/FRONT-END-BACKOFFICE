export interface IGetListInvestmentFundsResponse {
  codigo: string,
  nombre: string,
  moneda: string
}

export interface IGetCatalogElementResponse {
  codigo: string,
  nombre: string
}

export interface IRegisterRequestResponse {
  codReg: string;
}

export interface IRegisterRequestFormBody {
  codigoFondo: string;
  codigoParticipe: string;
  codigoApoderado: string;
  importe: string;
  usuarioRegistro: string;
}