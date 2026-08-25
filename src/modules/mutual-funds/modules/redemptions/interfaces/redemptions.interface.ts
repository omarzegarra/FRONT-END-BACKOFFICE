export type AccessProfile = "F" | "O" | "L" | string;

export interface IFundOption {
  codigo: string;
  nombre: string;
  moneda?: string;
}

export interface IStateOption {
  codigo: string;
  nombre: string;
}

export interface IParticipantOption {
  codigo: string;
  nombre: string;
  codigoPromotor?: string;
}

export interface IRescueRow {
  codigoRescate: number;
  fechaRegistro: string;
  fechaEjecucion: string;
  hor_SUS?: string;
  usuarioRegistro?: string;
  codigoParticipe: string;
  nombreParticipe: string;
  tipoRescate: number;
  tipoRescateNombre: string;
  cantidad: number;
  monedaNombreL?: string;
  estado1: number;
  estado2: number;
  estado3: number;
  estado1Nombre: string;
  estado2Nombre: string;
  estado3Nombre: string;
  observaciones: string;
  documentoFlag: number;
  exts01?: string;
}

export interface IRescuesPaginationResult {
  content: IRescueRow[];
  totalPages: number;
  totalElements: number;
  page: number;
  size: number;
}

export interface IRescueDetail {
  fondo: string;
  tipoCliente: number;
  participeDescripcion: string;
  codigoParticipe: number;
  listaMancomunados: Array<any>;
  personaJuridica: { razonSocial?: string; nombreComercial?: string; ruc?: string; listaApoderados?: Array<any> };
  tipoRescate: number;
  tipoRescateNombre: string;
  cantidad: number;
  bancoCC: string;
  bancoNombre: string;
  tipoCuenta: string;
  moneda: number;
  monedaNombre?: string;
  bancoCCI: string;
  fechaEjecucion: string;
  estado1: number;
  estado1Nombre: string;
  estado2: number;
  estado2Nombre: string;
  estado3: number;
  estado3Nombre: string;
  observaciones: string;
}

export interface IRescueBank {
  codigo: string;
  nombre: string;
}

export interface IAccountInFile {
  sec: string;
  banco: string;
  tipocta: string;
  moneda: string;
  cta: string;
  cci: string;
  idbanco: string;
  idmoneda: string;
}

export interface IRescueRegisterForm {
  codigoRescate: number;
  participe: string;
  codigoParticipe: string;
  codigoFondo: string;
  codigoPromotor: string;
  tipoRescate: string;
  ctaBancaria: string;
  cantidad: string;
  bancoCC: string;
  bancoCodigo: string;
  tipoCuenta: string;
  moneda: string;
  bancoCCI: string;
  fechaEjecucion: string;
}
