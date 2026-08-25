export interface RegistrarRow {
  id: number
  fideicomisoId: number
  instruccion: string
  fechaRegistro: string

  bancoCargo: number
  cuentaCargo: string

  beneficiario: string
  cuentaDestino: string

  moneda: "Soles" | "Dólares"
  monto: number

  estado: "Registrado" | "Aprobado" | "Rechazado"
  esMasivo: boolean
  documentoId: number | null
  esExtranet: boolean
  instruccionIdExtranet: number | null
  estadoTesoreria: "Registrado" | "Aprobado" | "Rechazado",
  voucherId: number | null,
  nombrePatrimonio: string
  estadoProcesamiento: "PROCESANDO" | "PROCESADO_OK" | "PROCESADO_ERROR" | "NO_APLICA" | null
  numeroIntento: number | null
  puedeReprocesar: boolean
  tipoOperacion?: string | null
  tipoCambio?: number | null
  montoDestino?: number | null
  referencia?: string | null
  fechaEmisionCheque?: string | null
  fechaCobroCheque?: string | null
}

export interface BancoResponse {
  id: number
  nombre: string
  codigo: string
}

export interface TipoCuentaResponse {
  id: number
  nombre: string
  codigo: string
}

export interface ReglaCuentaResponse {
  entidadFinancieraId: number
  tipoCuentaCodigo: string
  nroCaracteres: number
}

export interface TipoDocumentoResponse {
  codigo: string
  descripcion: string
  longitudMin: number
  longitudMax: number | null
}

export interface RegistroForm {
  cuentaCargo: any
  beneficiarios: any[]
  cartaAdjunta: File | null
  imagenes: File[]
  archivoMasivo: File | null
}

export interface CategoriaResponse {
  id: number
  nombre: string
  estado: boolean
  tipoPagoId: number
  tipoPagoNombre: string
}

export interface EntidadPagoResponse {
  id: number
  tipoPagoId: number
  tipoPagoNombre: string
  categoriaId: number | null
  categoriaNombre: string | null
  tipoDocumento: string
  numeroDocumento: string
  nombreRazonSocial: string
  estado: boolean
}

export interface SelectOption<T = any> {
  value: number | string
  label: string
  data?: T
}

export interface InstruccionResponse {
  instruccionId: number
  fideicomisoId: number
  bancoCargo: number
  instruccion: string
  fechaRegistro: string
  cuentaCargo: string
  beneficiario: string
  cuentaDestino: string
  moneda: string
  monto: number
  estado: string
  esMasivo: boolean
  documentoId: number | null
  esExtranet: boolean
  instruccionIdExtranet: number | null
  estadoTesoreria: string
  voucherId: number | null
  nombrePatrimonio: string
  estadoProcesamiento: "PROCESANDO" | "PROCESADO_OK" | "PROCESADO_ERROR" | "NO_APLICA" | null
  numeroIntento: number | null
  puedeReprocesar: boolean
  tipoOperacion?: string | null
  tipoCambio?: number | null
  montoDestino?: number | null
  referencia?: string | null
  fechaEmisionCheque?: string | null
  fechaCobroCheque?: string | null
}

export interface UsuarioResponse {
  codUsu: number
  nombre: string
  apellidoPaterno: string
  apellidoMaterno: string
  auth: string
  numeroDocumento: string
  correo: string
}
