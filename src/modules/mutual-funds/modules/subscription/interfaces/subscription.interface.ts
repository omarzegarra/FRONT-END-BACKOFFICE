
export interface IGetListStatusResponse {
  codigo: string,
  nombre: string
}

export interface IGetListSuscripcionesBody {
  fondo: string,
  participe: string,
  fechaReg: string,
  estado: string,
  codusu: string,
  canal?: string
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
  canal: string;
  codRegPadre: string;
}


export interface IMutualFundSubscriptionFormat {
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
  canal: string;
  codRegPadre: string;
  /** Valor calculado SOLO para la columna "Código de Registro".
   *  Si codRegistro !== codRegPadre -> `${codRegPadre}-1`, caso contrario codRegistro.
   *  Las acciones/servicios siguen usando codRegistro sin cambios. */
  codRegistroDisplay: string;
}

export interface IGetListCertificates {
  data: ICertificadoData[];
  fecha: string;
}

export interface ICertificadoData {
  fileName: string;
  filePathSP: string;
}
