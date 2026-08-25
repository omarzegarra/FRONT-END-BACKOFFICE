export interface ICustomerInformationNewResponse {
  nombreCuenta: string;
  titularPersona: TitularPersona;
}

export interface TitularPersona {
  conyugue: TitularPersona;
  beneficiarios: TitularPersona[] | null;
  apoderados: TitularPersona[] | null;
  mancomunados: TitularPersona[] | null;
  resultadoCliente: ResultadoCliente;
}

export interface ResultadoCliente {
  extranjero: boolean;
  tipoDocumento: string;
  descripcionTipoDoc: string;
  datosPersonales: DatosPersonales;
  buscadorResultado: BuscadorResultado;
  inspectorResultado: InspectorResultado;
  sentinelResultado: SentinelResultado;
  tipoDocumentoSuper: string;
  numeroDocumentoSuper: string;
  regLaboral : string;
  regLaboralStatus : string;
  regLaboralFlag : string;
}

export interface BuscadorResultado {
  coicidenciaLavadoActivo: boolean;
  rutasEncontradasLA: string[];
  coicidenciaDenuncias: boolean;
  rutasEncontradasD: string[];
  coicidenciaCorrupcion: boolean;
  rutasEncontradasC: string[];
  listadoLA: ListadoFiles[];
  listadoD: ListadoFiles[];
  listadoC: ListadoFiles[];
}

export interface ListadoFiles {
  ruta: string;
  codigo: string;
  uri: string;
  fechaCaptura: string;
  grupo: string;
}

export interface DatosPersonales {
  documento: string;
  estadoCivil: null | string;
  genero: null | string;
  fechaEmisionDocumento: string;
  fechaVencimientoDocumento: string;
  noCaduca?: string | null;
  fechaNacimiento: string;
  nombresApellidos: string;
  nacionalidad: null | string;
  pep: boolean;
  conflictoPep: boolean;
  motivoConflictoPep: string;
  fechaEvaluacion: string;
}

export interface InspectorResultado {
  existeListaAlertada: boolean;
  listaAlertadas: ListAlertasInspektor[];
}

export interface ListAlertasInspektor {
  idGrupoLista: string;
  nombreGrupoLista: string;
  nombreTipoLista: string;
  fuenteConsulta: string;
  tipoPersona: string;
  alias: string;
  delito: string;
  zona: string;
  link: string;
  otraInformacion: string;
}

export interface SentinelResultado {
  puntajeNivelCrediticio: string;
  calificacion: string;
}
