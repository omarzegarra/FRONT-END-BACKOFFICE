export interface IFideicomisoListResponse {
  lista: IPagedResult<IFideicomiso>;
  statusCodeValue: string;
}

export interface IPagedResult<T> {
  content: T[];
  pageable: IPageable;
  last: boolean;
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
  sort: ISort;
  numberOfElements: number;
  first: boolean;
  empty: boolean;
}

export interface IPageable {
  pageNumber: number;
  pageSize: number;
  sort: ISort;
  offset: number;
  unpaged: boolean;
  paged: boolean;
}

export interface ISort {
  unsorted: boolean;
  empty: boolean;
  sorted: boolean;
}

export interface IFideicomiso {
  strIdFide: string;
  aliasIdFide: string;
  propuesta: IPropuesta;
  strNombFidu: string;
  strFactorFidu: string;
  strFecFirma: string;
  strFecIni: string;
  strFecFin: string;
  strFecAprob: string;
  strIdEstado: string;
  strEstado: string;
  strIdEstApr: string | null;
  strIdEstRec: string | null;
  strIdEstDev: string | null;
  strIdEstSus: string | null;
  strFecInscri: string;
  strFechaMinuta: string;
  strColorEstado: string;
  libreria: string;
}

export interface IPropuesta {
  idProp: number;
  strCodProp: string;
  strTipoFide: string;
  selTipoFide: string;
  strTipoPlazo: string;
  selTipoPlazo: string;
  nTipoPlazo: number;
  strTipoMoneda: string;
  selTipoMoneda: string;
  nTipoCompra: number;
  nTipoVenta: number;
  nPatSoles: number;
  nPatDolar: number;
  strPatAdmin: string;
  strDenominacionFide: string;
  strResumenEjecutivoProp: string;
  strRec: string;
  strDir: string;
  strFile: string;
  strPag: string;
  strPatSoles: string;
  strnTipoPlazo: string;
  strTipoCompra: string;
  strEstado: string;
  selEstado: string;
  strEstRevisar: string;
  strEstAprobar: string;
  strEstRechazar: string;
  strEstDevolver: string;
  strEstDevForma: string;
  strEstDevFondo: string;
  strEstFinal: string;
  strTextProp: string;
  strCortoMoneda: string;
  strAprobacion: string;
  nComEstructuracion: number;
  nComAdministracion: number;
  nComSinEjecucion: number;
  nComEjecucion: number;
  nPorPatrimonio: number;
  strPlazoEstimado: string;
  strFecchaImpresion: string;
  strGrpAutonomia: string;
  strEstModificar: string;
  strEstBaja: string;
  strFecAprobacion: string;
  strFlagEditar: string;
  strAprbAutonomia: string;
  strDesAprbAutonomia: string;
  strFlagModAprobacion: string;
  strMotivo: string;
  strFechaEmision: string;
}

export interface IUsuariosResponse {
  lista: IUsuario[];
}

export interface IUsuario {
  codCli: number;
  tipDoc: number;
  numDoc: string;
  ruc: string;
  apellidopaterno: string;
  apellidomaterno: string;
  nombres: string;
  rsoc: string;
  estado: string;
  rol: number;
}

export interface IUsuarioParticipeResponse {
  lista: IUsuarioParticipe[];
  statusCodeValue: string;
}

export interface ITipoDocumentosResponse {
  lista: ITipoDocumento[];
  statusCodeValue: string;
}

export interface IUsuarioParticipe {
  intIdFide: number;
  intIdProp: number;
  strTipoFide: string;
  strDescTipoFide: string;
  orden_validador: number;
  intTipoCliente: number;
  intIdCliente: number;
  intIdInterviniente: number;
  strNombreCompleto: string;
  intTipoDoc: number;
  strDescTipoDoc: string;
  strNroDoc: string;
  strPruebaAcida: string;
  strNivEndeudamiento: string;
  strRentFinanc: string;
  strRetInversion: string;
  strApalancamiento: string;
  strClasSBS: string;
  strIdEstado: string;
  strDescEstado: string;
  strActEconomica: string;
  strIdFides: string;
  strUsuarioReg: string;
  strRol: number;
  strOrdenValidador: number;
}

export interface IRegistrarFidesRequest {
  intIdProp: number;
  strTipoFide: string;
  intIdCliente: number;
  strUsuarioReg: string;
  orden_validador: number;
}

export interface IDeleteUsuarioParticipeResponse {
  estado: boolean;
  msgRspta: string;
}

export interface IDeleteFidesRequest {
  codCliente: string;
  codProp: string;
  tipoFide: string;
}

export interface IValidadoresFideicomisoRequest {
  cantValidadores: number;
  correoUsuarioExt: string;
  fideicomisoCodigo: string;
}

export interface ITipoDocumento {
  id: IDTipoDocumento;
  descor: string;
  deslar: string;
}

export interface IDTipoDocumento {
    digide: string;
    codtab: string;
}