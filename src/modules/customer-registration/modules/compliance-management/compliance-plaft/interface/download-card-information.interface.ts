export interface IDownloadCardInformationBody {
  codigoCliente?: string;
  codigoEmpresa?: string;
  numeroDocumento: string;
  tipoDocumento: string;
  modo: string;
}

export interface ICardPlaftInformation {
  customerCode?: string;
  companyCode?: string;
  documentNumber: string;
  documentType: string;
  mode: string;
}