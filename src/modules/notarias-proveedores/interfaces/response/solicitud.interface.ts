import { BaseResponse } from "@global/global.interface";

export interface ISolicitudItem {
  id: number;
  proveedorIdDesc: string;
  razonsocial: string;
  fecha: string;
  usuCrea: string;
  estadoDesc: string;
  estado: number;
  facturas: string | null;
  subTotal: number;
  igv: number;
  total: number;
  clienteFacturaIdDesc: string;
  entornoDesc?: string;
  comprobante?: boolean;
  comprobanteEstado?: number | null;
  estMasivo?: number | null;
  comprobantes?: ISolicitudComprobanteItem[] | null;
  pagosRegistrales?: any[] | null;
}

export interface ISolicitudPaginatedData {
  data: ISolicitudItem[];
  totalItems: number;
}

export type ISolicitudListResponse = BaseResponse<ISolicitudPaginatedData>;

export interface ISolicitudResumenData {
  agrupadoPorEstado: Record<string, number>;
  agrupadoPorRazonSocial: Record<string, number>;
}

export type ISolicitudDashboardResponse = BaseResponse<{ data: ISolicitudResumenData }>;

export interface IDocumento {
  id: number;
  name: string;
  url: string;
}

export interface IFacturaItem {
  id: number;
  tipoServicioId: number;
  tipoServicioDesc: string;
  descripcion: string;
  cantidad: number;
  precioUnitario: number;
  subTotal: number;
  igv: number;
  total: number;
  tipoMoneda: string;
  clienteId: number;
  clienteDesc: string;
  clienteRuc: string;
}

export interface ISolicitudComprobanteItem {
  id: number;
  clTotal?: number;
  emDocSerie?: string;
  emDocCorrel?: string;
  emRazonsoc?: string;
  emRuc?: string;
  clRazonsoc?: string;
  clRuc?: string;
  clFormpago?: string;
  clMoneda?: string;
  clFecemi?: string;
  clFecvto?: string;
  estado?: number;
}

export interface ISolicitudPagoRegistralItem {
  id: number;
  importe?: number;
  ticketNumero?: string;
  denoServicio?: string;
  moneda?: string;
  estado?: number;
}

export interface ISolicitudDetail {
  id: number;
  empresa: string;
  proveedorIdDesc: string;
  proveedorRuc: string;
  clienteFacturaIdDesc: string;
  fecha: string;
  usuCrea: string;
  estadoDesc: string;
  estado: number;
  documentos: IDocumento[];
  facturas: IFacturaItem[];
  pagos: { name: string; id?: string; url?: string }[];
  correos: string[];
  subTotal: number;
  igv: number;
  total: number;
  comprobantes?: ISolicitudComprobanteItem[];
  pagosRegistrales?: ISolicitudPagoRegistralItem[];
  correosAdicionales?: string;
  pagaCliente?: number;
  codigoCliente?: string;
  listaSolicitudDetalle?: any[];
}

export type ISolicitudDetailResponse = BaseResponse<ISolicitudDetail>;

export interface IEstadoItem {
  codigo: string;
  descripcion: string;
}

export type IEstadosResponse = BaseResponse<IEstadoItem[]>;

export interface IEmpresaItem {
  id: number;
  label: string;
}

export type IEmpresasResponse = BaseResponse<IEmpresaItem[]>;

export interface IClienteItem {
  id: number;
  razonSocial: string;
}

export type IClientesResponse = BaseResponse<IClienteItem[]>;

export interface IProveedorItem {
  id: number;
  label: string;
  razonSocial: string;
}

export type IProveedoresResponse = BaseResponse<IProveedorItem[]>;

export interface ITipoServicioItem {
  id: number;
  nombre: string;
  co_cuenta_cont: string;
  usuCrea: string;
}

export type ITipoServiciosResponse = BaseResponse<ITipoServicioItem[]>;

export interface IBancoItem {
  id: number | string;
  label: string;
}

export type IBancosResponse = BaseResponse<IBancoItem[]>;

export interface IClienteFideicomisoItem {
  codigoCliente: string;
  nombreCliente: string;
  tipoCliente: number;
}

export type IClientesFideicomisoResponse = BaseResponse<IClienteFideicomisoItem[]>;

export interface ITipoRegistroItem {
  codigo: string;
  descripcion: string;
}

export type ITiposRegistroResponse = BaseResponse<ITipoRegistroItem[]>;

export interface IEntornoItem {
  id: number | string;
  name: string;
}

export interface IComprobantePagoDetalle {
  id: number;
  descripcion: string;
  unidad: string;
  cantidad: number;
  precioUni: number | string;
  total: number | string;
}

export interface IComprobantePago {
  estado: number;
  estadoSolicitud: number;
  empresaId: number;
  clienteFacturaId: number;
  idEntorno?: number | string;
  entornos?: IEntornoItem[];
  emRazonsoc?: string;
  emRuc?: string;
  emDireccion?: string;
  emDocSerie?: string;
  emDocCorrel?: string;
  emDocTipo?: string;
  clFecemi?: string;
  clFecvto?: string;
  clRuc?: string;
  clRazonsoc?: string;
  clDireccion?: string;
  clFormpago?: string;
  clMoneda?: string;
  observaciones?: string;
  clTotOpeGra?: number | string;
  clTotOpeIna?: number | string;
  clTotOpeExo?: number | string;
  clTotOpGrat?: number | string;
  clTotDscts?: number | string;
  clIgv?: number | string;
  clTotal?: number | string;
  idEntregable?: number;
  documentos?: { name: string }[];
  documentosprovedor?: { id: number; name: string; url: string; attachmentTypeId?: number }[];
  listaComprobantePagoDetalle?: IComprobantePagoDetalle[];
  pagosRegistrales?: { estado: number | string; [k: string]: any }[];
  nombreNotaria?: string;
  emailNotaria?: string;
  documentosRechazo?: { id: string; nombre: string; motivo?: string }[];
}

export type IComprobantePagoResponse = BaseResponse<IComprobantePago>;

export interface IPagoMasivoItem {
  comprobante: string;
  fechaEmision: string;
  pagadorRazonSocial: string;
  proveedor: string;
  ruc: string;
  detalle: string;
  total: number | string;
  descMoneda: string;
  bancoCargo: string;
  bancoAbono: string;
  libreria?: string;
  [k: string]: any;
}

export type IPagosMasivosResponse = BaseResponse<IPagoMasivoItem[]>;

export interface ICuentaPagadorItem {
  codigo: string;
  descripcion: string;
}

export type ICuentasPagadorResponse = BaseResponse<ICuentaPagadorItem[]>;

export interface IClientePagoMasivoItem {
  id: number;
  razonSocial: string;
  libreria?: string;
}

export type IClientesPagoMasivoResponse = BaseResponse<IClientePagoMasivoItem[]>;

export interface IPagoMasivoReporteDetalleItem {
  id: number;
  tipoPago: string;
  comprobante: string;
  descripcion: string;
  moneda: string;
  total: number;
  nombrepdf: string;
  idSolitud?: number | string;
}

export interface IPagoMasivoReporteItem {
  id: number;
  idSolicitud: number;
  fechaReg: string;
  descEmpresa: string;
  descPagador: string;
  descProveedor: string;
  ruc: string;
  cuentaAbono: string;
  cciAbono: string;
  moneda: string;
  total: number;
  tipoPago: string;
  comprobante: string;
  descripcion: string;
  totalDetalle: number;
  detalle: IPagoMasivoReporteDetalleItem[];
}

export type IPagosMasivosReporteResponse = BaseResponse<IPagoMasivoReporteItem[]>;
