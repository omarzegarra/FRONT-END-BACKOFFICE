// export interface INaturalPersonResponse {

export interface IFirstStepNaturalPersonResponse {
  ordenActual: number;
  completadoGeneral: boolean;
  datosBasicos: DatosBasicos;
  datosResidencia: DatosResidencia;
  datosExtras: DatosExtras;
  datosVinculacion: DatosVinculacion;
  datosTrabajo: DatosTrabajo;
  mancomunado: boolean;
}

export interface INaturalPersonResponse
  extends IFirstStepNaturalPersonResponse {
  datosBancarios: DatosBancarios;
  datosPerfilInversionita: DatosPerfilInversionista;
  datosOrigenFondo: DatosOrigenFondo;
  numMancomunado: number;
  mancomunados: null | IFirstStepNaturalPersonResponse[];
  mancomunado: boolean;
}
export interface DatosBasicos {
  orden: number;
  completado: boolean;
  ordenMancomunado: number;
  registro: null;
  codigoEmpresa: string;
  codigoCliente: number;
  tipoDocumento: string;
  nroDocumento: string;
  apellidoPat: string;
  apellidoMat: string;
  nombres: string;
  nroRuc: string;
  funcionario: string;
  codigoTipoCuentaCliente: string;
  fondoMutuos: string;
  fondoInversiones: string;
  vinculacion: string;
  tipoVinculacion: string;
  porcentajeParticipacion: string;
  principal: null;
  efectosTributarios: string;
  modalidadColocacion: null;
  envioFicha: string;
  acptPdpr: boolean;
  aceptaPd: boolean;
  usuario: string;
  codigoUsuario: string;
  descTipoCuentaPersona: string;
  nombresCompletos: string;
  codigoClienteFinal: string;
  tieneOFVI: string;
  tieneOFD: string;
  tieneOFS: string;
  tipoFirmaFicha: string;
  tieneRut: string;
}
export interface DatosResidencia {
  orden: number;
  completado: boolean;
  ordenMancomunado: number;
  codCliente: string;
  pais: string;
  departamento: string;
  provincia: string;
  distrito: string;
  direccion: string;
  tipDoc: string;
  nroDoc: string;
}
export interface DatosExtras {
  orden: number;
  completado: boolean;
  ordenMancomunado: number;
  codCliente: string;
  genero: string;
  nac1: string;
  nac2: string;
  codPaisRes: string;
  codPaisNac: string;
  anioNac: string;
  mesNac: string;
  diaNac: string;
  correo: string;
  nroCelular: string;
  tipDoc: string;
  nroDoc: string;
  nroRuc: null;
  pasaporte: null;
  estadoCivil: string;
  paisConyuge: null;
  tipoDocConyuge: string;
  nroDocConyuge: string;
  nombresConyuge: string;
  apePatConyuge: string;
  apeMatConyuge: string;
  diaNacConyuge: string;
  mesNacConyuge: string;
  anioNacConyuge: string;
  generoConyuge: string;
  empresa: string;
  numTin: string;
  indicadorTin: string;
  descMotivoTin: string;
  beneficiarios: Beneficiario[];
  vinculacion: null;
  tipoVinculacion: null;
  tipoBeneficiario: string;
  indVinculacion: string;
  indTipoVinculacion: string | null;
  pepConyugue: "" | "0" | "1";
  parentsConyugue: Parientes[];
  codigoResidenciaConyuge: string;
  codigoPaisNacimientoConyuge: string;
}

export interface Beneficiario {
  indiceBen: string;
  tipoBen: string;
  nombres: string;
  apePat: string;
  apeMat: string;
  tipoDoc: string;
  nroDoc: string;
  docTipoBen: string;
}

export interface DatosBancarios {
  orden: number;
  completado: boolean;
  ordenMancomunado: number;
  codCliente: string;
  bancos: BancodDatosBancarios[];
}

export interface BancodDatosBancarios {
  codCliente: null;
  parCodSec: null;
  parCodBanco: string;
  descBanco: string;
  parTCuenta: string;
  desCuenta: string;
  parMoneda: string;
  descMoneda: string;
  parNroCuenta: string;
  parNroCCI: string;
  company: string;
}

export interface DatosOrigenFondo {
  orden: number;
  completado: boolean;
  ordenMancomunado: number;
  codCliente: string;
  fondos: FondosOrigenFondo[];
  operaciones: FondosOrigenFondo[];
  perfilInversionista: {
    codigopregunta: string;
    codigorespuesta: string;
  }[];
}

export interface FondosOrigenFondo {
  id: number;
  descripcion: string;
  obs: string;
  estado: boolean;
}

export interface DatosTrabajo {
  orden: number;
  completado: boolean;
  ordenMancomunado: number;
  codCliente: string;
  tipoDocumento: string;
  numeroDocumento: string;
  codsituacion: string;
  profesion: string;
  actividad: string;
  centrolabores: string;
  cargo: string;
  tiemposervicio: string;
  codingresos: string;
  direccionlaboral: string;
  ocupacion: string;
  estadovinculacion: null;
}

export interface DatosVinculacion {
  orden: number;
  completado: boolean;
  ordenMancomunado: number;
  codCliente: string;
  codigoEmpresa: string;
  tipoDocumento: string;
  numeroDocumento: string;
  telefono: string;
  email: string;
  laborpublica: string;
  pep?: "" | "0" | "1";
  institucional: string;
  entidadPublica: string;
  cargoPublica: string;
  parientes: Parientes[];
  tipoVinculacion: null;
  hasApoderado: string;
  apoderado: Apoderado;
  apoderados: Apoderado[];
}

export interface Parientes {
  relationCode: string;
  relatedClientId: string;
  managementType: string;
  personType: string;
  vinculo: string;
  paternoLastName: string;
  tipoDocumento: string;
  documentNumber: string;
  maternoLastName: string;
  firstName: string;
  companyName: string;
  percentage: string;
}

export interface Apoderado {
  tipoDocumento: string;
  numeroDocumento: null | string;
  nombres: null | string;
  appaterno: null | string;
  apmaterno: null | string;
  sexo: string;
  nacionalidad: null | string;
  codPaisNac: null | string;
  diaNac: string;
  mesNac: string;
  anoNac: string;
  codPais: null | string;
  direccion: null | string;
  codDist: null | string;
  telefono: null | string;
  correo: null | string;
  estCivil: null | string;
  profesion: string;
  partidaRegistral: null | string;
  paisPoder: null | string;
  tipoFirma: null | string;
  diaPoderInsc: null | string;
  mesPoderInsc: null | string;
  anoPoderInsc: null | string;
}

export interface DatosPerfilInversionista {
  orden: number;
  completado: boolean;
  ordenMancomunado: number;
  codCliente: string;
  perfilInversionista: {
    codigopregunta: string;
    codigorespuesta: string;
  }[];
}
