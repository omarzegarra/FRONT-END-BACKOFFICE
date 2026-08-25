export interface IJuridicalDataRequest {
  codCliente: string;
  codEmpresa: string;
  faseRegistro: string;
}

export interface IJuridicalDataByCompanyRequest {
  tipoDoc: string;
  nroDoc: string;
  codigoEmpresa: string
}