export interface ICustomerJuridicalInformationResponse {
  nombreCuenta: string;
  titularPersona: TitularPersonaJuridical;
}

export interface TitularPersonaJuridical {
  beneficiarios: PersonaEvaluada[] | null;
  relacionados: PersonaEvaluada[] | null;
  relacionadosJuridicos?: PersonaEvaluada[] | null;
  apoderados: PersonaEvaluada[] | null;
  mancomunados: PersonaEvaluada[] | null;
  resultadoCliente: ResultadoClienteJuridical;
}

export interface PersonaEvaluada {
  resultadoCliente: ResultadoClienteJuridical;
}

export interface ResultadoClienteJuridical {
  nombreCuenta: string;
  extranjero: boolean;
  tipoDocumento: string;
  descripcionTipoDoc: string;
  datosPersonales: DatosPersonalesJuridical;
  buscadorResultado: BuscadorResultadoJuridical;
  inspectorResultado: InspectorResultadoJuridical;
  sentinelResultado: SentinelResultadoJuridical;
  tipoDocumentoSuper: string;
  numeroDocumentoSuper: string;
  regLaboral: string;
  regLaboralStatus: string;
  regLaboralFlag: string;
  pais?: string;
  fechaInscripcion: string;
  fechaIniActividades: string;
  actividadEconomica: string;
  ciiuActEconomica: string;
  estadoContribuyente: string;
  condicionContribuyente: string;
}

export interface DatosPersonalesJuridical {
  documento: string;
  estadoCivil: string | null;
  genero: string | null;
  fechaEmisionDocumento: string | null;
  fechaVencimientoDocumento: string | null;
  fechaNacimiento: string | null;
  nombresApellidos: string;
  nacionalidad: string | null;
  motivoConflictoPep: string;
  fechaEvaluacion: string;
  pepRegistro: string | null;
  fechaInscripcion: string;
  fechaIniActividades: string;
  actividadEconomica: string;
  ciiuActEconomica: string;
  actividadEconomicaSecundaria?: string;
  ciiuActEconomicaSecundaria?: string;
  actividadesEconomicasSecundarias?: string[];
  actividadComercioExterior?: string;
  sistemaEmisionComprobante?: string;
  sistemaContabilidad?: string;
  departamento?: string;
  provincia?: string;
  distrito?: string;
  direccion?: string;
  nombreComercial?: string | null;
  partidaRegistral?: string | null;
  paisInscripcion?: string | null;
  correoCorporativo?: string | null;
  celular?: string | null;
  estadoContribuyente: string;
  condicionContribuyente: string;
  pep: boolean;
  conflictoPep: boolean;
}

export interface BuscadorResultadoJuridical {
  coicidenciaLavadoActivo: boolean;
  rutasEncontradasLA: string[];
  coicidenciaDenuncias: boolean;
  rutasEncontradasD: string[];
  coicidenciaCorrupcion: boolean;
  rutasEncontradasC: string[];
  listadoLA: ListadoComplianceFile[];
  listadoD: ListadoComplianceFile[];
  listadoC: ListadoComplianceFile[];
  uriBusquedaLA: string;
  uriBusquedaD: string;
  uriBusquedaC: string;
  errorBusqueda: boolean;
  errorInspektor: boolean;
  errorSentinel: boolean;
}

export interface ListadoComplianceFile {
  ruta: string;
  codigo: string;
  uri: string;
  fechaCaptura: string;
  grupo: string;
}

export interface InspectorResultadoJuridical {
  existeListaAlertada: boolean;
  listaAlertadas: ListaAlertadaInspektor[];
}

export interface ListaAlertadaInspektor {
  idGrupoLista?: string;
  nombreGrupoLista?: string;
  nombreTipoLista?: string;
  fuenteConsulta?: string;
  delito?: string;
  zona?: string;
  otraInformacion?: string;
}

export interface SentinelResultadoJuridical {
  puntajeNivelCrediticio: string;
  calificacion: string;
  deudaSBS: number;
  deudaImpaga: number;
  deudaBancarias: DeudaBancaria[];
  sabio: SabioResultado | null;
}

export interface DeudaBancaria {
  anio: string;
  mes: string;
  nivelCrediticio: string;
  entidad: string;
  deuda: number;
}

export interface SabioResultado {
  Resul: string;
  Motivos: string[] | null;
  ScoreSabio: number;
  NivSco: string;
  DesSco: string;
  CapacidadPago: string;
  CuoEst: string;
}
