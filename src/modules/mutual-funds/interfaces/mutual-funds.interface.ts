export type Perfil = "funcionario" | "tesoreria" | "legal" | "consulta"; 

interface IPerfiles {
  FUNCIONARIO: Perfil;
  TESORERIA: Perfil;
  LEGAL: Perfil;
  CONSULTA: Perfil;
}

export const Perfiles : IPerfiles= {
  FUNCIONARIO: "funcionario",
  TESORERIA: "tesoreria",
  LEGAL: "legal",
  CONSULTA: "consulta"
}

export interface IMutualFundSubscription {
  importeDepositar: string;
  fecsusiso: string;
  usuapr01: string;
  numdoc42: string;
  nombres: string;
  fecingrs01ISO: string;
  codigosab: string;
  comisionesIntermediacion: string;
  cuen01: string;
  fecapr: string;
  horapr: string;
  tipocli: string;
  ncom01: string;
  nombrefuncp: string;
  numdocfuncp: string;
  agentecolocador: string;
  codFondo: string;
  codParticipe: string;
  codApoderado: string;
  importeSuscripcion: string;
  diaRegistro: string;
  mesRegistro: string;
  anioRegistro: string;
  estadoSuscripcion: string;
  codRegistro: string;
  usuario: string;
  observaciones: string;
  codSuscripcion: string;
  estLiq: string;
  estLiqDesc: string;
  extensionDocumento: string;
  nombreFondo: string;
  tipoCliente: string;
  tipoDocParticipe: string;
  descTipoDocParticipe: string;
  numDocParticipe: string;
  nombreParticipe: string;
  tipoDocApod: string;
  descTipoDocApod: string;
  numDocApod: string;
  nombreApoderado: string;
  descEstSuscripcion: string;
  fechaRegistro: string;
  horaRegistro: string;
  codMonedaSuscripcion: string;
  descMonedaSuscripcion: string;
  flagDocumento: string;
  cantCuotas: string;
  fechaInversion: string;
  valorCuota: string;
  urlContrato: string;
  urlOrden: string;
  urlCronograma: string;
  tipoOperacion: string;
  procedenciaAbono: string;
  subTipoAbono: string;
  funcionario: string;
  razonSocial: string;
}

export interface IGetFMListParticipantsRequest {
  search: string | null;
  codUsu: string;
  codigoFondo?: string;
}

export interface IGetFMListParticipantsResponse {
  codigo: string;
  nombre: string;
  codigoPromotor: string;
}

export interface IGetFMListInvestmentFundsResponse {
  codigo: string,
  nombre: string,
  moneda: string
}

export interface IFMParticipantItem {
  code: number;
  fullName: string;
  documentType: number;
  documentNumber: string;
  promoterCode: number;
  quotaQuantity: number;
  quotaValue: number;
  investmentAmount: number;
}

export interface IFMQuoteValue {
  fundCode: number;
  day: number;
  month: number;
  year: number;
  value: number;
}

export interface IFMParticipantsAndQuoteValueResponse {
  participants: IFMParticipantItem[];
  quoteValue: IFMQuoteValue;
}

export interface IRedemptionCalculatorResponse {
  mensaje: string;
  numeroCuotas: number;
  valorCuota: number;
  comision: number;
  impuestoRenta: number;
  importeBruto: number;
  importeNeto: number;
  costoPromedio: number;
  totalCuotasParticipe: number;
  tasaImprnt: number;
}

export interface IMutualFundSubscriptionDeposit {
  nroOperacion: string;
  formaDeposito: string;
  codigoBanco: string;
  importeDeposito: string;
  codigoDeposito: string;
  cuentaBanco: string;
  codigoGeneralBanco: string;
  nombreBanco: string;
  codMoneda: string;
  descMoneda: string;
  codRegistro: string;
  tipoOperacion: string;
  fileExt: string;
}

export interface IMutualFundAmountCalc {
  importeTotal : string;
  totalDepositos: string;
  importeDevolver: string;
}

export interface IMutualFundSubscriptionDetails {
  datos: IMutualFundSubscription;
  depositos: IMutualFundSubscriptionDeposit[];
  calculoImporte : IMutualFundAmountCalc;
  
}
