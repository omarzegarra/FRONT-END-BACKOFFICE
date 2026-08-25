import { RelatedManagementFilters } from "../schema/related-filter.schema";

export interface IPermissionBody {
  codUsuario: number;
  codModulo: number;
  codOpcion: number;
}

export interface IRelatedPermisos {
  puedeEditar: boolean;
  puedeEliminar: boolean;
}

export interface ICatalogRelatedResponse {
  id: number;
  descripcion: string;
}

export interface IParentescoRef {
  tipoDocumento: number;
  numeroDocumento: string;
  nombre?: string;
}

export interface IParentescoRefFormat {
  documentType: string;
  documentNumber: string;
  name?: string;
}

export interface IRelatedRegisterBody {
  tipoDocumento: string;
  numeroDocumento: string;
  nombreCompleto: string;
  codigoPais: string;
  codigoEmpresa: number;
  listaCodigoEmpresasVinculadas: number[];
  tipoVinculacionId: string;
  relacionId?: number;
  cargoId?: number;
  porcentajeParticipacion: number;
  fechaInicio: string;
  fechaFin: string;
  codusu: string;
  estado: string;
  financiamiento?: string;
  moneda?: string;
  importe?: number;
  subTipo?: string;
  tipoPersona?: number;
  listaEmpresasLaborales?: number[];
  vinculacionParentesco?: boolean;
  parentescos?: IParentescoRef[];
  criterioVinculacion?: string;
}

export interface IRelatedByIdBody {
  idVinculacion: number;
  idPersona: number;
  tipoDocumento: number;
  codigoEmpresa: string;
  numeroDocumento: string;
  nombreCompleto: string;
  codigoPais: string;
  tipoVinculacionId: string;
  relacionId: string;
  cargoId: number;
  porcentajeParticipacion: number;
  fechaInicio: string;
  fechaFin: string;
  estado: string;
  empresasVinculadas: string[];
  financiamiento?: string;
  moneda?: string;
  importe?: number;
  subTipo?: string;
  tipoPersona?: number;
  listaEmpresasLaborales?: number[];
  motivoRechazo?: string;
  vinculacionParentesco?: boolean;
  parentescos?: (IParentescoRef & { nombreAsociado?: string })[];
  criterioVinculacion?: string;
}

export interface IRelatedByIdBodyFormat {
  linkageId: number;
  personId: number;
  documentType: number;
  companyCode: string;
  documentNumber: string;
  fullName: string;
  countryCode: string;
  linkageTypeId: string;
  relationId: string;
  positionId: number;
  participationPercentage: number;
  startDate: string;
  endDate: string;
  status: string;
  linkedCompanies: string[];
  isFinanced?: boolean;
  financingCurrency?: string;
  financingAmount?: number;
  linkageSubtype?: string;
  personType?: string;
  workingCompany?: string;
  rejectionReason?: string;
  familyLinkage?: boolean;
  familyLinkageRefs?: IParentescoRefFormat[];
  linkageCriteria?: string;
}

export interface IRelatedUpdateBody extends IRelatedRegisterBody {
  idPersona: number;
}

export interface IRelated {
  id: number;
  empresa: string;
  empresaLaboral: string;
  tipoVinculacion: string;
  tipoDocumento: string;
  numeroDocumento: string;
  nombre: string;
  tipoPersona: string;
  relacion: string;
  cargo: string;
  pais: string;
  porcentajeParticipacion: number | null;
  estado: string;
  financiamiento?: string;
  moneda?: string;
  importe?: number;
  subTipo?: string;
}

export interface IRelatedFormat {
  id: number;
  company: string;
  workingCompany: string;
  affiliationType: string;
  documentType: string;
  documentNumber: string;
  name: string;
  personType: string;
  relation: string;
  position: string;
  country: string;
  ownershipPercentage: number | null;
  status: string;
  linkageSubtype: string
  financing: string;
  financingCurrency: string;
  financingAmount: number
}

export interface IRelatedListResponse {
  data: IRelated[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface IUrlParamsRelated {
  empresaId: number;
  nombre: string;
  nroDocumento: string;
  tipoVinculacionId: string;
  relacionId: number;
  cargoId: number;
  estado: string;
  page: number;
  size: number;
}

export interface IExportMasiveRelatedBody extends IUrlParamsRelated, IPermissionBody {
  startDate: string;
  endDate: string;
}

export interface IUploadMasiveRelatedBody extends IPermissionBody {
  data: FormData;
}

export interface IValidationError {
  fila: number;
  campo: string;
  mensaje: string;
}

export interface IFilaInfo {
  fila: number;
  numeroDocumento: string;
  nombre: string;
}

export interface IUploadMasiveResponse {
  totalFilas: number;
  insertados: number;
  actualizados: number;
  sinCambios: number;
  omitidos: number;
  erroresValidacion: IValidationError[];
  erroresInsercion: any[];
  filasActualizadas: IFilaInfo[];
}

export interface IValidationErrorFormat {
  row: number;
  field: string;
  message: string;
}

export interface IFilaInfoFormat {
  row: number;
  documentNumber: string;
  name: string;
}

export interface IMassiveUploadFormatResponse {
  totalRows: number;
  inserted: number;
  updated: number;
  unchanged: number;
  skipped: number;
  validationErrors: IValidationErrorFormat[];
  insertionErrors: IValidationErrorFormat[];
  updatedRows: IFilaInfoFormat[];
}

export interface IRejected {
  idVinculacion: number;
  empresa: string;
  tipoDocumento: string;
  numeroDocumento: string;
  nombre: string;
  cargo: string;
  motivoRechazo: string;
  fechaRechazo: string;
  rechazadoPor: string;
  usuarioSolicitante: string;
  vecesRechazado: number;
  tipoRechazo: string;
}

export interface IRejectedFormat {
  id: number;
  company: string;
  documentType: string;
  documentNumber: string;
  name: string;
  position: string;
  rejectionReason: string;
  rejectionDate: string;
  rejectedBy: string;
  requestedBy: string;
  rejectionCount: number;
  rejectionType: "ELIMINACION" | "EDICION";
}

export interface IRejectedListResponse {
  data: IRejected[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface IUrlParamsRejected {
  empresaId: number;
  nombre: string;
  nroDocumento: string;
  page: number;
  size: number;
}

export interface IHistoryItem {
  version: number;
  fecha: string;
  usuario: string;
  tipoEvento: string;
  aprobadoGerencia: string;
  motivo: string;
  origen: string;
  idLote: number;
  nombreArchivoLote: string;
  cargo: string;
  relacion: string;
}