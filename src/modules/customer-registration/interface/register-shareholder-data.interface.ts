export interface IRegisterShareholderLinkage {
  personType: string;
  relatedClientId: number;
  managementType: string;
  
  tipoDocumento: string;
  numeroDocumento: string;
  
  nombres?: string;
  apellidoPaterno?: string;
  apellidoMaterno?: string;
  vinculo?: string;
  relationCode?: string;
  
  razonSocial?: string;
  participacionPorcent?: string;
}

export interface IRegisterShareholderData {
  codigoCliente: string;
  codigoEmpresa: string;
  tipoPersona: string;
  secuencialRel: string;
  codigoRelacionado: string;

  tipoDoc: string;
  nroDoc: string;

  apePat?: string;
  apeMat?: string;
  nombres?: string;

  razonSocial?: string;

  estadoCivil?: string;
  fechNacimiento?: string;
  paisNacimiento?: string;
  nacionalidad?: string;

  paisResidencia: string;
  distrito: string;
  direccionResidencia: string;

  participacionPorcent: string;

  profesion?: string;
  ocupacion?: string;
  centroTrabajo?: string;
  cargo?: string;

  esPep: string;
  institucion?: string;
  cargoPep?: string;

  telefono: string;
  email: string;

  paisConstitucion?: string;

  parientes?: IRegisterShareholderLinkage[];
  usuario: string;
}

export interface IRegisterShareholderDataNarutalBody {
  secuencialRel: string;
  codigoCliente: string;
  tipoPersona: string;
  codigoRelacionado: string;

  tipoDoc: string;
  nroDoc: string;

  apePat: string;
  apeMat: string;
  nombres: string;

  fechNacimiento: string;
  paisNacimiento: string;
  nacionalidad: string;

  paisConstitucion: string;
  distrito: string;
  direccionResidencia: string;

  telefono: string;
  email: string;

  participacionPorcent: string;

  profesion: string;
  centroTrabajo: string;
  cargo: string;

  esPep: string;
  institucion: string;
  cargoPep: string;
  estadoCivil: string;
  ocupacion: string;

  parientes: IRegisterShareholderLinkage[];
  razonSocial?: string;
}

export interface IRegisterShareholderDataJuridicalBody {
  secuencialRel: number;
  codigoCliente: string;
  tipoPersona: string;
  tipoDoc: string;
  nroDoc: string;
  razonSocial: string;
  paisNacimiento: string;
  paisDomicilio: string;
  direccionResidencia: string;
  participacionPorcent: string;
}

export type IRegisterShareholderBody = IRegisterShareholderData;