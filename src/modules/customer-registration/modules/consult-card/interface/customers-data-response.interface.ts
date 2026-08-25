export interface ICustomerDataResponse {
  content: CustomerCard[];
  pageable: Pageable;
  totalPages: number;
  totalElements: number;
  last: boolean;
  size: number;
  number: number;
  sort: Sort[];
  numberOfElements: number;
  first: boolean;
  empty: boolean;
}

export interface CustomerCard {
  codigoCliente: number;
  clienteNombres: string;
  tipoDocumento: number;
  tipoDocumentoDesc: string;
  numeroDocumento: string;
  codigoCavali: number;
  tipoCliente: number;
  descripcionTipoCliente: string;
  codigoClienteCorp: number;
  tipoEstado: string;
  descripcionEstado: string;
  param1: number;
  nombreFuncionario: string;
  eapr: string;
  erec: string;
  edev: string;
  esus: string;
  valExsite: string;
  fecha: string;
  hora: string;
  nbur01: string;
  flagTerminado: boolean;
  flagEnvioFicha: boolean;
  fondoMutuo: boolean;
  fondoInversion: boolean;
  descripcionTipoCuentaPN: string;
  descripcionTipoCuentaPAT: string;
  descripcionTipoCuentaPJ: string;
  tieneRUT: boolean;
  extraWebTitulo: string;
  extraWebRuta: string;
  tieneUsuario: string;
  usuarioExtra: string | null;
  isReportePlaft: boolean;
  idChat: number;
  tieneExcepcion: string;
  tieneFirmaCliente: boolean;
  tieneFirmaRepresentante: boolean;
  tieneFichaAprobada: boolean;
}

export interface Pageable {
  pageNumber: number;
  pageSize: number;
  sort: Sort[];
  offset: number;
  paged: boolean;
  unpaged: boolean;
}

export interface Sort {
  direction: string;
  property: string;
  ignoreCase: boolean;
  nullHandling: string;
  descending: boolean;
  ascending: boolean;
}
