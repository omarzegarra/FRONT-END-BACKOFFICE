export interface ICuentaMaestraResponse {
  items: ICuentaMaestraItem[];
  pagination: {
    page: number;
    size: number;
    totalPages: number;
    totalItems: number;
  };
}

export interface ICuentaMaestraItem {
  id: number;
  cuenta: string;
  nombreCuenta: string;
  tipoCuenta: string;
  estado: string;
  fechaCreacion?: string;
  usuarioCreacion?: string | null;
  fechaAprobacion?: string | null;
  usuarioAprobacion?: string | null;
  motivo?: string | null;
  tipoPcge?: string | null;

  moneda?: number | null;
  seUtiliza: string | null;
  eeff?: string | null;
  corriente?: number | null;
  cod?: string | null;
  signoEeff?: string | null;
}

export interface GetCuentasMaestrasParams {
  page: number;
  size: number;
  cuenta?: string;
  nombre?: string;
  tipoCuenta?: string;
  estado?: string;
}

export interface CreateCuentaMaestraPayload {
  rubro: number;
  cuenta: number;
  scta: number;
  auxl: number;
  subaux: number;
  subau1: number;
  nombreCuenta: string;
  tipoCuenta: string;
}

export interface UpdateCuentaMaestraPayload {
  nombreCuenta: string;
  tipoCuenta: string;
}

export interface IAlineamientoCuentaMaestra {
  idAlineamiento?: number;
  idCuentaMaestra?: number;
  patrimonioId: number;
  patrimonio?: string;
  cuentaLegacy?: string | null;
  nombre?: string | null;
  estado: "ALINEADA" | "PENDIENTE" | "REEMPLAZADA" | "NO_EXISTE" | string;
  fechaAlineamiento?: string | null;
  usuario?: string | null;

  rubro?: number;
  cuenta?: number;
  scta?: number;
  auxl?: number;
  subaux?: number;
  subau1?: number;
  observacion?: string | null;
}

export interface RegistrarAlineamientoPayload {
  patrimonioId: number;
  rubro: number;
  cuenta: number;
  scta: number;
  auxl: number;
  subaux: number;
  subau1: number;
  observacion?: string | null;
}

export interface ICargaMasivaResultItem {
  fila: number;
  codigoCuenta: string;
  nombreCuenta: string;
  tipoCuenta: "T" | "M";
  rubro: number | null;
  cuenta: number | null;
  scta: number | null;
  auxl: number | null;
  subaux: number | null;
  subau1: number | null;
  esValido: boolean;
  mensaje: string;
  moneda: number | null;
  seUtiliza: boolean | null;
  eeff: string | null;
  tipoCorriente: string | null;
  cod: string | null;
  signoEeff: string | null;
  tipoPcge: string | null;
}

export interface CrearCuentaMaestraCargaMasivaPayload {
  rubro: number;
  cuenta: number;
  scta: number;
  auxl: number;
  subaux: number;
  subau1: number;
  nombreCuenta: string;
  tipoCuenta: "T" | "M";
  moneda: number | null;
  seUtiliza: boolean | null;
  eeff: string | null;
  corriente: string | null;   // mapeado desde tipoCorriente
  cod: string | null;
  signoEeff: string | null;
  usuarioCreacion: string;
  tipoPcge: string | null;
}

export interface EnviarAprobacionMasivaPayload {
  ids: number[];
}

export interface EnviarAprobacionMasivaResponse {
  totalSolicitado: number;
  totalProcesado: number;
  totalOmitido: number;
  mensaje: string;
}

export interface AprobarMasivoPayload {
  ids: number[];
}

export interface AprobarMasivoResponse {
  totalSolicitado: number;
  totalProcesado: number;
  totalOmitido: number;
  mensaje: string;
}

export interface RechazarMasivoPayload {
  ids: number[];
  motivo: string;
}

export interface RechazarMasivoResponse {
  totalSolicitado: number;
  totalProcesado: number;
  totalOmitido: number;
  mensaje: string;
}

export interface IGeneralResponse {
  success: boolean;
  message: string;
  data: any;
}