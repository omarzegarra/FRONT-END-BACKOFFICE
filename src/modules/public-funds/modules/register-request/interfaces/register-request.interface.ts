export interface IGetListInvestmentFundsResponse {
  codigo: string,
  nombre: string,
  moneda: string
}

export interface IGetCatalogElementResponse {
  codigo: string,
  nombre: string
}

export interface IGetFundConfigResponse {
  utilidad: string;
  moneda: string;
  teaIni: string;
  teaOpe: string;
  fechaIniPreoperativa: string;
  fechaFinPreoperativa: string;
  descMoneda: string;
  plazo: string;
  descUtilidad: string;
  cuotasMinimas: string;
  codFon: string;
  horaFin: string;
  fechaIniOperativa: string;
  fechaFinOperativa: string;
  habilitaEnSimulador: string;
  habilitaEnSuscripcion: string;
  id: string;
}

export interface IGetValueQuotaResponse {
  valorCuota: string;
  tipoOperacion: string;
}

export interface IGetCuotasByParticipantAndFundResponse {
  data: string;
  message: string;
}

export interface IGetInvestmentValueResponse {
  valorInversion: string;
}

export interface IGetInvestmentCommissionResponse {
  comisionesIntermediacion: string;
  montoDepositado: string;
}

export interface IRegisterRequestResponse {
  codReg: string;
}


export interface IRegisterRequestFormBody {
  codigoFondo: string;
  codigoParticipe: string;
  codigoApoderado: string;
  importe: string;
  fechaInversion: string;
  fechaRegistro: string;
  cantCuotas: number;
  valorCuota: string;
  tipoOperacion: string;
  comisionesIntermediacion: string;
  montoDepositado: string;
  tipoProcAbono: string;
  subTipoProcAbono: string;
  usuarioRegistro: string;
}