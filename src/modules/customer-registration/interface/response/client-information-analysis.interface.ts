export interface ClientInformationAnalysisJuridicalResponse {
  nombreCuenta: string
  titularPersona: TitularPersona
}

export interface TitularPersona {
  beneficiarios: Beneficiario[]
  relacionados: Relacionado[]
  apoderados: Apoderado[]
  mancomunados: any[]
  resultadoCliente: ResultadoCliente4
}

export interface Beneficiario {
  resultadoCliente: ResultadoCliente
}

export interface ResultadoCliente {
  nombreCuenta: string
  extranjero: boolean
  tipoDocumento: string
  descripcionTipoDoc: string
  datosPersonales: DatosPersonales
  buscadorResultado: BuscadorResultado
  inspectorResultado: InspectorResultado
  sentinelResultado: SentinelResultado
  tipoDocumentoSuper: string
  numeroDocumentoSuper: string
  regLaboral: string
  regLaboralStatus: string
  regLaboralFlag: string
}

export interface DatosPersonales {
  documento: string
  estadoCivil: string
  genero: string
  fechaEmisionDocumento: string
  fechaVencimientoDocumento: string
  fechaNacimiento: any
  nombresApellidos: string
  nacionalidad: string
  motivoConflictoPep: string
  fechaEvaluacion: string
  pepRegistro: any
  conflictoPep: boolean
  pep: boolean
}

export interface BuscadorResultado {
  coicidenciaLavadoActivo: boolean
  rutasEncontradasLA: string[]
  coicidenciaDenuncias: boolean
  rutasEncontradasD: string[]
  coicidenciaCorrupcion: boolean
  rutasEncontradasC: string[]
  listadoLA: any[]
  listadoD: any[]
  listadoC: any[]
  uriBusquedaLA: string
  uriBusquedaD: string
  uriBusquedaC: string
  errorBusqueda: boolean
  errorSentinel: boolean
  errorInspektor: boolean
}

export interface InspectorResultado {
  existeListaAlertada: boolean
  listaAlertadas: any[]
}

export interface SentinelResultado {
  puntajeNivelCrediticio: string
  calificacion: string
  deudaSBS: number
  deudaImpaga: number
  deudaBancarias: DeudaBancaria[]
  sabio: Sabio
}

export interface DeudaBancaria {
  anio: string
  mes: string
  nivelCrediticio: string
  entidad: string
  deuda: number
}

export interface Sabio {
  Resul: string
  Motivos: any
  ScoreSabio: number
  NivSco: string
  DesSco: string
  CapacidadPago: string
  CuoEst: string
}

export interface Relacionado {
  resultadoCliente: ResultadoCliente2
}

export interface ResultadoCliente2 {
  nombreCuenta: string
  extranjero: boolean
  tipoDocumento: string
  descripcionTipoDoc: string
  datosPersonales: DatosPersonales2
  buscadorResultado: BuscadorResultado2
  inspectorResultado: InspectorResultado2
  sentinelResultado: SentinelResultado2
  tipoDocumentoSuper: string
  numeroDocumentoSuper: string
  regLaboral: string
  regLaboralStatus: string
  regLaboralFlag: string
}

export interface DatosPersonales2 {
  documento: string
  estadoCivil: string
  genero: string
  fechaEmisionDocumento: any
  fechaVencimientoDocumento: any
  fechaNacimiento: any
  nombresApellidos: string
  nacionalidad: string
  motivoConflictoPep: string
  fechaEvaluacion: string
  pepRegistro: any
  conflictoPep: boolean
  pep: boolean
}

export interface BuscadorResultado2 {
  coicidenciaLavadoActivo: boolean
  rutasEncontradasLA: string[]
  coicidenciaDenuncias: boolean
  rutasEncontradasD: string[]
  coicidenciaCorrupcion: boolean
  rutasEncontradasC: string[]
  listadoLA: any[]
  listadoD: any[]
  listadoC: any[]
  uriBusquedaLA: string
  uriBusquedaD: string
  uriBusquedaC: string
  errorBusqueda: boolean
  errorSentinel: boolean
  errorInspektor: boolean
}

export interface InspectorResultado2 {
  existeListaAlertada: boolean
  listaAlertadas: any[]
}

export interface SentinelResultado2 {
  puntajeNivelCrediticio: string
  calificacion: string
  deudaSBS: number
  deudaImpaga: number
  deudaBancarias: DeudaBancaria2[]
  sabio: Sabio2
}

export interface DeudaBancaria2 {
  anio: string
  mes: string
  nivelCrediticio: string
  entidad: string
  deuda: number
}

export interface Sabio2 {
  Resul: string
  Motivos: string[]
  ScoreSabio: number
  NivSco: string
  DesSco: string
  CapacidadPago: string
  CuoEst: string
}

export interface Apoderado {
  resultadoCliente: ResultadoCliente3
}

export interface ResultadoCliente3 {
  nombreCuenta: string
  extranjero: boolean
  tipoDocumento: string
  descripcionTipoDoc: string
  datosPersonales: DatosPersonales3
  buscadorResultado: BuscadorResultado3
  inspectorResultado: InspectorResultado3
  sentinelResultado: SentinelResultado3
  tipoDocumentoSuper: string
  numeroDocumentoSuper: string
  regLaboral: string
  regLaboralStatus: string
  regLaboralFlag: string
}

export interface DatosPersonales3 {
  documento: string
  estadoCivil: string
  genero: string
  fechaEmisionDocumento: any
  fechaVencimientoDocumento: any
  fechaNacimiento: any
  nombresApellidos: string
  nacionalidad: string
  motivoConflictoPep: string
  fechaEvaluacion: string
  pepRegistro: any
  conflictoPep: boolean
  pep: boolean
}

export interface BuscadorResultado3 {
  coicidenciaLavadoActivo: boolean
  rutasEncontradasLA: string[]
  coicidenciaDenuncias: boolean
  rutasEncontradasD: string[]
  coicidenciaCorrupcion: boolean
  rutasEncontradasC: string[]
  listadoLA: any[]
  listadoD: any[]
  listadoC: any[]
  uriBusquedaLA: string
  uriBusquedaD: string
  uriBusquedaC: string
  errorBusqueda: boolean
  errorSentinel: boolean
  errorInspektor: boolean
}

export interface InspectorResultado3 {
  existeListaAlertada: boolean
  listaAlertadas: any[]
}

export interface SentinelResultado3 {
  puntajeNivelCrediticio: string
  calificacion: string
  deudaSBS: number
  deudaImpaga: number
  deudaBancarias: DeudaBancaria3[]
  sabio: Sabio3
}

export interface DeudaBancaria3 {
  anio: string
  mes: string
  nivelCrediticio: string
  entidad: string
  deuda: number
}

export interface Sabio3 {
  Resul: string
  Motivos: string[]
  ScoreSabio: number
  NivSco: string
  DesSco: string
  CapacidadPago: string
  CuoEst: string
}

export interface ResultadoCliente4 {
  nombreCuenta: string
  extranjero: boolean
  tipoDocumento: string
  descripcionTipoDoc: string
  datosPersonales: DatosPersonales4
  buscadorResultado: BuscadorResultado4
  inspectorResultado: InspectorResultado4
  sentinelResultado: SentinelResultado4
  tipoDocumentoSuper: string
  numeroDocumentoSuper: string
  regLaboral: string
  regLaboralStatus: string
  regLaboralFlag: string
}

export interface DatosPersonales4 {
  documento: string
  estadoCivil: string
  genero: string
  fechaEmisionDocumento: any
  fechaVencimientoDocumento: any
  fechaNacimiento: string
  nombresApellidos: string
  nacionalidad: string
  motivoConflictoPep: string
  fechaEvaluacion: string
  pepRegistro: any
  conflictoPep: boolean
  pep: boolean
}

export interface BuscadorResultado4 {
  coicidenciaLavadoActivo: boolean
  rutasEncontradasLA: string[]
  coicidenciaDenuncias: boolean
  rutasEncontradasD: string[]
  coicidenciaCorrupcion: boolean
  rutasEncontradasC: string[]
  listadoLA: ListadoLa[]
  listadoD: ListadoD[]
  listadoC: ListadoC[]
  uriBusquedaLA: string
  uriBusquedaD: string
  uriBusquedaC: string
  errorBusqueda: boolean
  errorSentinel: boolean
  errorInspektor: boolean
}

export interface ListadoLa {
  ruta: string
  codigo: string
  uri: string
  fechaCaptura: string
  grupo: string
}

export interface ListadoD {
  ruta: string
  codigo: string
  uri: string
  fechaCaptura: string
  grupo: string
}

export interface ListadoC {
  ruta: string
  codigo: string
  uri: string
  fechaCaptura: string
  grupo: string
}

export interface InspectorResultado4 {
  existeListaAlertada: boolean
  listaAlertadas: any[]
}

export interface SentinelResultado4 {
  puntajeNivelCrediticio: string
  calificacion: string
  deudaSBS: number
  deudaImpaga: number
  deudaBancarias: DeudaBancaria4[]
  sabio: Sabio4
}

export interface DeudaBancaria4 {
  anio: string
  mes: string
  nivelCrediticio: string
  entidad: string
  deuda: number
}

export interface Sabio4 {
  Resul: string
  Motivos: string[]
  ScoreSabio: number
  NivSco: string
  DesSco: string
  CapacidadPago: string
  CuoEst: string
}
