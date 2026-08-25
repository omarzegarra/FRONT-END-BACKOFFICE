export interface IRegisterJuridicalBeneficiaryDataBody {
  secuencialRel: string;
  codigoCliente: string;
  codigoEmpresa: string;
  codigoRelacionado: string;

  tipoBeneficiario: string;
  tipoDoc: string;
  nroDoc: string;

  apePat: string;
  apeMat: string;
  nombres: string;

  fechNacimiento: string;
  nacionalidad: string;
  paisNacimiento: string;

  paisDomicilio: string;
  direccionResidencia: string;

  telefono: string;
  email: string;

  esPep: string;
  cargoPep: string;
  institucion: string;

  estadoCivil: string;

  regpatrimonial: string;
  conyugeTipoDoc: string;
  conyugeNroDoc: string;
  conyugeApePat: string;
  conyugeApeMat: string;
  conyugeNombres: string;
  conyugeFechNacimiento: string;

  parientes: IRegisterBeneficiaryLinkage[];
  usuario: string;
}

export interface IRegisterBeneficiaryLinkage {
  relationCode: string;
  relatedClientId: number;
  managementType: string;
  personType: string;
  vinculo: string;

  tipoDocumento: string;
  numeroDocumento: string;

  apellidoPaterno?: string;
  apellidoMaterno?: string;
  nombres?: string;

  companyName?: string;
  participacion?: string;
}