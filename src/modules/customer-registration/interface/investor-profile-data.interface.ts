export interface IInvestorProfileQuestionsAndResponse {
  codPregunta: string;
  codRespuesta: string;
}

export interface IRegisterInvestorProfileDataBody {
  codCliente: string;
  company: string;
  usuario: string;
  perfilInversionista: IInvestorProfileQuestionsAndResponse[];
}

export interface IInvestorNaturalProfileBody {
  registro: string;
  tipoDocumento: string;
  numeroDocumento: string;
  company: string;
  codigoCliente: string;
  usuario: string;
  perfilInversionista: {
    codigopregunta: string;
    codigorespuesta: string;
  }[];
}
