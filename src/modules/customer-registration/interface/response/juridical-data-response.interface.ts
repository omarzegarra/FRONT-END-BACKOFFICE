import { BeneficiaryDataForm } from "modules/customer-registration/registration-card/juridical-person/modules/beneficiary-data-juridical/schemas/beneficiary-data.schema";
import { GeneralDataJuridical } from "modules/customer-registration/registration-card/juridical-person/modules/general-data-juridical/schemas/general-data-juridical.schema";
import { InvestmentDataSchema } from "modules/customer-registration/registration-card/juridical-person/modules/investment-data-juridical/schema/investment-data.schema";
import { ProxyDataForm } from "modules/customer-registration/registration-card/juridical-person/modules/proxy-data-juridical/schemas/proxy.schema";
import { ShareholderDataJuridicalSchema } from "modules/customer-registration/registration-card/juridical-person/modules/shareholder-data/schema/shareholder-data-juridical.schema";
import { ShareholderDataNaturalSchema } from "modules/customer-registration/registration-card/juridical-person/modules/shareholder-data/schema/shareholder-data-natural.schema";

export interface ISecuentialCode {
  codigoSecuencial: number;
}

export interface IJuridicalDataResponse {
  completadoGeneral: boolean;
  ordenActual: number;
  datosCuenta: IDatosCuenta;
  datosTitular: IDatosTitular;
  apoderados: IApoderado[];
  domicilio: IDomicilio;
  contacto: IContacto;
  actividad: IActividad;
  beneficiarios: IBeneficiario[];
  origenFondos: Record<string, string>;
  datosCuentaBancaria: IBankingData[];
  perfilInversionista: IPerfilInversionista[];
  accionistas: IAccionista[];
  faseActual: string;
}


export interface IDatosCuenta {
  tipoCliente: string | null;
  fondosMutos: string | null;
  fondosInversion: string | null;
  vinculacion: string | null;
  tipoVinculacion: string | null;
  envioFicha: string | null;
  politicaProteccionDatos: boolean
  tratamientoDatos: boolean
  flagCompletado: boolean
  funcionario: string | null;
  fechaRegistro: string | null;
  fechaActualizacion: string | null;
  tipoPersonaDesc: string | null;
  identificadorPersona: string | null;
  vinculacionDesc: string | null;
  tipoVinculacionDesc: string | null;
  funcionarioData: any
  empresaDesc: string | null;
  fondosMutuosSafDesc: string | null;
  diaRegistro: string | null;
  mesRegistro: string | null;
  anioRegistro: string | null;
  diaModificacion: string | null;
  mesModificacion: string | null;
  anioModificacion: string | null;
  mesModificacionDesc: string | null;
  mesRegistroDesc: string | null;
  codCavali: string | null;
  fideicomisario: string | null;
  fideicomitente: string | null;
}

export interface IDatosTitular {
   tipoCuenta: null | string
  razonSocial: null | string
  nombreComercial: null | string
  lugarConstitucion: null | string
  lugarInscripcion: null | string
  tipoDoc: null | string
  nroDoc: null | string
  nroPartidaRegistral: null | string
  diaConstitucion: null | string
  mesConstitucion: null | string
  anioConstitucion: null | string
  email: null | string
  tipoDocDesc: null | string
  domiciliado: null | string
  lugarConstDesc: null | string
  flagCompletado: boolean
  descPerfil: null | string
  tipoPjOtros: null | string
  numTin: null | string
  indicadorTin: null | string
  descMotivoTin: null | string
}

export interface IDomicilio {
  departamento: string
  provincia: string
  distrito: string
  direccion: string
  telefono: string
  departamentoDesc: string
  provinciaDesc: string
  distritoDesc: string
  flagCompletado: boolean
}

export interface IActividad {
  diaInicio: string
  mesInicio: string
  anioInicio: string
  esInversionista: string
  ciuu: string
  paisDesarrollo: string
  estadoContrib: string
  condicionContrib: string
  situacionTributaria: string
  ciuuDesc: string
  flagCompletado: boolean
  paisDesarrolloDesc: string
  sujetoUif: string
  oficialCumplimiento: string
}

export interface IPerfilInversionista {
  idPregunta: null | string;
  idRespuesta: null | string;
}

export interface IContacto {
  apePat: string
  apeMat: string
  nombres: string
  email: string
  telefono: string
  flagCompletado: boolean
}

export interface IApoderado {
   tipoDoc: string
  nroDoc: string
  nombres: string
  apePat: string
  apeMat: string
  genero: string
  nacionalidad: string
  paisRes: string
  paisNac: string
  diaNac: string
  mesNac: string
  anioNac: string
  estadoCivil: string
  tipoFirma: string
  diaInscripcion: string
  mesInscripcion: string
  anioInscripcion: string
  nroPartidaRegistral: string
  paisInscripcion: string
  esPep: string
  codigoSecuencial: string
  telefono: string
  email: string
  segundaNacionalidad: string
  nacionalidad2: string
  profesion: string
  tipoDocDesc: string
  generoDesc: string
  nacionalidadDesc: string
  paisResDesc: string
  paisNacDesc: string
  estadoCivilDesc: string
  distritoDesc: string
  provinciaDesc: string
  departamentoDesc: string
  tipoFirmaDesc: string
  direccion: string
  ubigeo: string
  nacionalidadDesc2: string
  paisInscripcionDesc: string
  tipoDoc2: string
  nroDoc2: string
  institucion: string
  cargoPep: string
  ocupacion: string
  cargo: string
  parientes: ParienteResponse[]
}

export interface ParienteResponse {
  codCli: any
  codSecuencia: string
  codParentesco: string
  desParentesco: any
  tipoDocumento: string
  numDocumento: string
  nombres: string
  razonSocial: string
  apellidoPaterno: string
  apellidoMaterno: string
  codTipoMancomunado: string
  codTipoPersona: string
  tipoPersona?: string
  codTipoVinculo: string
  estado: string
  porcentaje: string
}

export interface IAccionista {
  id?: string
  codSecuencia: string
  ccli: string
  codRelacionado: string
  tipoPersona: string
  tipoDoc: string
  nroDoc: string
  nombres: string
  apePat: string
  apeMat: string
  razonSocial: string
  nacionalidad: string
  diaNac: string
  mesNac: string
  anioNac: string
  paisRes: string
  paisNac?: string
  direccion: string
  ubigeo: string
  telefono: string
  email: string
  porcentaje: string
  profesion: string
  centroLabores: string
  cargo: string
  estadoCivil: string
  ocupacion: string
  esPep: string
  genero?: string
  parientes: ParienteResponse[]
  paisConstitucion?: string;
  institucion: string;
  cargoPep: string;
}

export interface IBeneficiario {
  id: string;
  codRelacionado: string
  cli: string

  apePat: string
  apeMat: string
  nombres: string

  tipoBeneficiario: string
  tipoDoc: string
  nroDoc: string

  diaNacimiento: string
  mesNacimiento: string
  anioNacimiento: string

  nacionalidad: string
  paisNacimiento: string
  paisResidencia: string

  direccionDomicilio: string
  cargo: string

  telefono: string
  email: string

  estadoCivil: string
  regPatrimonial: string

  tipoDocCy: string
  nroDocCy: string
  apePatCy: string
  apeMatCy: string
  nombresCy: string
  diaNacimientoCy: string
  mesNacimientoCy: string
  anioNacimientoCy: string

  esPep: string
  institucion: string 

  parientes: ParienteResponse[]
}

export interface IOrigenFondos {
  actividadEconomica: null | string;
  utilidadesDividendos: null | string;
  aportesAccionistas: null | string;
  donaciones: null | string;
  ventaBienes: null | string;
  arrendamiento: null | string;
  otros: null | string;
  descOtros: null | string;
  flagCompletado: boolean;
  
  opeAlternativo: boolean,
  opeMineras: boolean,
  opeReporte: boolean,
  opeADM: boolean,
  opeExtraBursatil: boolean,
  opeBursatil: boolean,
  opeExtranjero: boolean
}

export interface IBankingData {
  banco: string
  moneda: string
  tipoCuenta: string
  nroCuenta: string
  cci: string
  codSecuencial: string
  bancoDesc: string
  cuentaDesc: string
  monedaDesc: string
}

export interface IAccountDataFormat {
  clientType: null | string;
  mutualFunds: null | string;
  investmentFunds: null | string;
  relationship: null | string;
  relationshipType: null | string;
  sendFile: null | string;
  policyData: boolean;
  treatmentData: boolean;
  isCompleted: boolean;
  officer: null | string;
}

export interface IJuridicalDataToSchemas {
  isGeneralCompleted: boolean;
  currentOrder: number;
  accountData: IAccountDataFormat;
  holderData: GeneralDataJuridical;
  proxies: ProxyDataForm[];
  shareholders: IShareholders;
  beneficiaries: BeneficiaryDataForm[];
  investorProfile: InvestmentDataSchema;
}

export interface IShareholders {
  shareholderNatural: ShareholderDataNaturalSchema[];
  shareholderJuridical: ShareholderDataJuridicalSchema[];
}
