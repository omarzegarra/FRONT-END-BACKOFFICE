export interface IRegisterAditionalDataBody {
  registro: string;
  codCliente: string;
  genero: string;
  nac1: string;
  nac2: string;
  codPaisNac: string;
  anioNac: string;
  mesNac: string;
  diaNac: string;
  correo: string;
  nroCelular: string;
  tipDoc: string;
  nroDoc: string;
  estadoCivil: string;
  tipoDocConyuge: string | null;
  nroDocConyuge: string | null;
  nombresConyuge: string | null;
  apePatConyuge: string | null;
  apeMatConyuge: string | null;
  generoConyuge: string;
  diaNacConyuge: string;
  mesNacConyuge: string;
  anioNacConyuge: string;
  paisConyuge: string;
  codPaisResidenciaConyuge: string;
  codigoPaisNacimientoConyuge: string;
  empresa: string;
  numTin:  string;
  indicadorTin:  string;
  descMotivoTin:  string;
  tipoBeneficiario: string;
  beneficiarios: IBeneficiariesAdditionalData[];
  usuario: string;
  pepConyugue: string;
  parientesConyugue: IParentVinculationDataBody[];
}

export interface IParentVinculationDataBody {
  relationCode: string;//
  relatedClientId: number;//
  managementType: string;//
  documentNumber: string;//
  personType: string;//
  participacion?: string;//
  paternoLastName?: string;//
  companyName?: string;//
  maternoLastName?: string;//
  firstName?: string;//
  vinculo: string;//
  tipoDocumentoPariente: string;//
}

export interface IBeneficiariesAdditionalData {
  indiceBen: string;
  tipoBen: string;
  nombres: string;
  apePat: string;
  apeMat: string;
  tipoDoc: string;
  nroDoc: string;
}

