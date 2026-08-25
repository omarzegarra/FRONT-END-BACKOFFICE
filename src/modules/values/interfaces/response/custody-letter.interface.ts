import { BaseResponse } from "@global/global.interface";

export type ICustodyResponse = BaseResponse<DataCustody>;

export interface DataCustody {
  content: ICustody[];
  pageable: Pageable;
  totalElements: number;
  totalPages: number;
  last: boolean;
  size: number;
  number: number;
  sort: Sort;
  numberOfElements: number;
  first: boolean;
  empty: boolean;
}

export interface ICustody {
  codCarta: number;
  codEmpresa: number;
  nomEmpresa: string;
  codCliente: number;
  nomCliente: string;
  referencia: string;
  firmaCarta: string;
  estadoCarta: string;
  desEstadoCarta: string;
  usuRegCarta: string;
  nomUsuRegCarta: string;
  fecRegCarta: string;
  horRegCarta: string;
  numValores: number;
  valores: ValuesCustody[];
}

export interface ValuesCustody {
  codCartaVa: number;
  codValor: number;
  nemonicoVa: string;
  noEmisorVa: string;
  descTipoDocVa: string;
  codTAppVa: string;
  desTAppVa: string;
  numDocVa: string;
  codMonedaVa: string;
  descMonedaVa: string;
  montoVa: number;
  codObligVa: number;
  nomObligVa: string;
  fecEmiVa: string;
  fecVencVa: string;
  codEstadoVa: string;
  desEstadoVa: string;
  usuRegVa: string;
  nomRegVa: string;
  fecRegVa: string;
  horRegVa: string;
  flagConf1Va: string;
  desFlagConf1Va: string;
  usuConf1Va: string;
  nomUsuConf1Va: string;
  textoConf1Va: string;
  fecConf1Va: string;
  horConf1Va: string;
  flagConf2Va: string;
  desFlagConf2Va: string;
  usuConf2Va: string;
  nomConf2Va: string;
  textoConf2Va: string;
  fecConf2Va: string;
  horConf2Va: string;
  flagInformVa: string;
  numComentVa: number;
  isinVa: string;
  cinvVa: string;
  existeCargaArchivo: boolean,
  uriCargaArchivo: string,
  codInvoice: string,
  codRegistro: string
}

export interface Pageable {
  pageNumber: number;
  pageSize: number;
  sort: Sort;
  offset: number;
  paged: boolean;
  unpaged: boolean;
}

export interface Sort {
  empty: boolean;
  sorted: boolean;
  unsorted: boolean;
}

export interface ICustodyLetter {
  letterCode: number;
  companyCode: number;
  nameCompany: string;
  customerCode: number;
  nameCustomer: string;
  reference: string;
  letterSignature: string;
  letterState: string;
  letterStateDescription: string;
  userRegLetter: string;
  nameUserRegLetter: string;
  dateRegLetter: string;
  hourRegLetter: string;
  numberValues: number;
  values: IValuesCustodyLetter[];
}

export interface IValuesCustodyLetter {
  letterValueCode: number;
  valueCode: number;
  memotechnical: string;
  issuerNumber: string;
  typeDocDescription: string;
  appTypeCode: string;
  appTypeDescription: string;
  docNumberValue: string;
  codeCurrencyValue: string;
  descCurrencyValue: string;
  amountValue: number;
  codRequiredValue: number;
  nameRequiredValue: string;
  dateIssueValue: string;
  dateExpirationValue: string;
  codeStateValue: string;
  descStateValue: string;
  userRegValue: string;
  userNameValue: string;
  dateRegValue: string;
  hourRegValue: string;
  flagConf1Value: string;
  desFlagConf1Value: string;
  userConf1Value: string;
  nameUserConf1Value: string;
  textConf1Value: string;
  dateConf1Value: string;
  hourConf1Value: string;
  flagConf2Value: string;
  descFlagConf2Value: string;
  userConf2Value: string;
  nameConf2Value: string;
  textConf2Value: string;
  dateConf2Value: string;
  hourConf2Value: string;
  flagInformValue: string;
  numComentValue: number;
  isinValue: string;
  cinvValue: string;
  isExistUploadFile: boolean,
  uriUploadFile: string,
  codeTransferValue: string,
  codeRegister: string
}

export interface SelectedCodes {
  companyCode: number;
  letterCode: number;
  userRegLetter: string;
}
