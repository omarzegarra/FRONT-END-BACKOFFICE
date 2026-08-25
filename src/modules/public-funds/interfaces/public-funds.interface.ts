export type IPlacementType = "P" | "T";

export interface IPublicFundSubscription {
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
  originFund: string;
  processOriginFund: string;
}


export interface IPublicFundSubscriptionFormat {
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
  originFund: string;
  processOriginFund: string;
}


export interface IPublicFundSubscriptionDeposit {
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

export interface IPublicFundAmountCalc {
  importeTotal : string;
  totalDepositos: string;
  importeDevolver: string;
}

export interface IPublicFundSubscriptionDetails {
  datos: IPublicFundSubscription;
  depositos: IPublicFundSubscriptionDeposit[];
  calculoImporte : IPublicFundAmountCalc;
}



export interface IGetPlacementTypeResponse {
  tipoColocador: IPlacementType;
}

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