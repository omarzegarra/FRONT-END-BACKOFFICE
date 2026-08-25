export interface IPermissionBody {
  codUsuario: number;
  codModulo: number;
  codOpcion: number;
}

export interface IUrlParamsApproval {
  empresaId: number;
  page: number;
  size: number;
}

// --- Solicitudes individuales ---

export interface IParentescoRefDisplay {
  tipoDocumento: string;
  numeroDocumento: string;
  nombreAsociado?: string;
}

export interface IPendingIndividual {
  idVinculacion: number;
  empresa: string;
  empresaLaboral: string;
  empresasVinculadas: string[];
  tipoVinculacion: string;
  subTipo: string;
  tipoDocumento: string;
  numeroDocumento: string;
  nombre: string;
  tipoPersona: string;
  relacion: string;
  cargo: string;
  financiamiento: string;
  moneda: string;
  importe: number;
  porcentajeParticipacion: number;
  pais: string;
  estado: string;
  fechaInicio: string;
  fechaFin: string;
  fechaSolicitud: string;
  usuarioSolicitante: string;
  vinculacionParentesco: boolean;
  parentescos: IParentescoRefDisplay[];
  criterioVinculacion: string;
}

export interface IPendingIndividualFormat {
  id: number;
  company: string;
  workingCompany: string;
  linkedCompanies: string[];
  linkageType: string;
  linkageSubtype: string;
  documentType: string;
  documentNumber: string;
  name: string;
  personType: string;
  relation: string;
  position: string;
  isFinanced: boolean;
  financingCurrency: string;
  financingAmount: number;
  ownershipPercentage: number;
  country: string;
  status: string;
  startDate: string;
  endDate: string;
  requestDate: string;
  requestedBy: string;
  familyLinkage: boolean;
  familyLinkageRefs: IParentescoRefDisplay[];
  linkageCriteria: string;
}

export interface IPendingIndividualListResponse {
  data: IPendingIndividual[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// --- Lotes de carga masiva ---

export interface IPendingLote {
  idLote: number;
  nombreArchivo: string;
  usuarioSolicitante: string;
  fechaSolicitud: string;
  totalRegistros: number;
  pendientes: number;
  aprobados: number;
  rechazados: number;
}

export interface IPendingLoteFormat {
  id: number;
  fileName: string;
  requestedBy: string;
  requestDate: string;
  totalRows: number;
  pending: number;
  approved: number;
  rejected: number;
}

export interface IPendingLoteListResponse {
  data: IPendingLote[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ILoteDetailRow {
  idVinculacion: number;
  empresa: string;
  empresaLaboral: string;
  empresasVinculadas: string[];
  tipoVinculacion: string;
  subTipo: string;
  tipoDocumento: string;
  numeroDocumento: string;
  nombre: string;
  tipoPersona: string;
  relacion: string;
  cargo: string;
  financiamiento: string;
  moneda: string;
  importe: number;
  porcentajeParticipacion: number;
  pais: string;
  estado: string;
  fechaInicio: string;
  fechaFin: string;
  fechaSolicitud: string;
  usuarioSolicitante: string;
  vinculacionParentesco: boolean;
  parentescos: IParentescoRefDisplay[];
  criterioVinculacion: string;
}

export interface ILoteDetailRowFormat {
  id: number;
  company: string;
  workingCompany: string;
  linkedCompanies: string[];
  linkageType: string;
  linkageSubtype: string;
  documentType: string;
  documentNumber: string;
  name: string;
  personType: string;
  relation: string;
  position: string;
  isFinanced: boolean;
  financingCurrency: string;
  financingAmount: number;
  ownershipPercentage: number;
  country: string;
  status: string;
  startDate: string;
  endDate: string;
  requestDate: string;
  requestedBy: string;
  familyLinkage: boolean;
  familyLinkageRefs: IParentescoRefDisplay[];
  linkageCriteria: string;
}

export interface ILoteDetailListResponse {
  data: ILoteDetailRow[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

// --- Resolver (aprobar/rechazar) ---

export interface IResolveApprovalBody {
  ids: number[];
  accion: "APROBAR" | "RECHAZAR";
  usuario: string;
  motivo?: string;
}

export interface IResolveApprovalResponse {
  procesados: number;
  omitidosSegregacion: number;
}
