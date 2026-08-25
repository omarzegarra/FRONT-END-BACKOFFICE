export interface IVinculationDataBody {
  registro: string;
  principal: string;
  codCliente: string;
  codigoEmpresa: string;
  tipoDocumento: string;
  numeroDocumento: string;
  telefono: string;
  email: string;
  laborpublica: string;
  pep: string;
  institucional: string;
  entidadPublica: string;
  cargoPublica: string;
  parientes: IParentVinculationDataBody[];
  tipoVinculacion: string;
  hasApoderado: string;
  apoderado: IAuthorizedVinculationDataBody;
  usuario: string;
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

export interface IAuthorizedVinculationDataBody {
  tipoDocumento: number;
  numeroDocumento: string;
  nombres: string;
  appaterno: string;
  apmaterno: string;
  sexo: string;
  nacionalidad: string;
  codPaisNac: string;
  diaNac: number;
  mesNac: number;
  anoNac: number;
  codPais: string;
  direccion: string;
  codDist: string;
  telefono: string;
  correo: string;
  estCivil: string;
  profesion: number;
  partidaRegistral: string;
  paisPoder: string;
  tipoFirma: string;
  diaPoderInsc: string;
  mesPoderInsc: string;
  anoPoderInsc: string;
}
