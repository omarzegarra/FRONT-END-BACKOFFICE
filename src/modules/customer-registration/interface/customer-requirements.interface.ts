export interface IRequirementsCustomerResponse {
  codigoRequisito: number;
  descripcion: string;
  orden: number;
  ruta: string;
  fechaRegistro: string;
}

export interface IRequirementsCustomer {
  requirementCode: number;
  description: string;
  order: number;
  path: string;
  registrationDate: string;
}

export interface IRequirementsByCustomerResponse {
  statusGeneral: boolean;
  porcentaje: number;
  lista: IListRequirementsResponse[];
  listaAgrupada: IListRequirementGroup[];
}

export interface IListRequirementGroup {
  seccion: string;
  requisitos: IListRequirementsResponse[];
}


export interface IListRequirementsResponse {
  codigoRequisito: number;
  descripcionCorta: string;
  descripcion: string;
  orden: number;
  tipoDocumento: string;
  clave: string | null;
  tipoPersona: string;
  codigoCliente: null | string;
  codigoEmpresa: number | null;
  pathAdjunto: null | string;
  fechaAdjunto: string | null;
  esEditable: boolean;
  informacionTipoDocumento: string;
  activo: number;
  seccion: number;
  opcional: boolean;
}

export interface IRequirementsByCustomer {
  generalStatus: boolean;
  percentage: number;
  list: IListRequirements[];
  groupedList: IListRequirementGroup[];
}

export interface IListRequirementsGroup {
  section: string;
  requirements: IListRequirements[];
}

export interface IListRequirements {
  requirementCode: number;
  shortDescription: string;
  description: string;
  order: number;
  documentType: string;
  key: string | null;
  personType: string;
  customerCode: string | null;
  companyCode: number | null;
  attachmentPath: string | null;
  attachmentDate: string | null;
  isEditable: boolean;
  informationTypeDocument: string;
  active: number;
  optional: boolean;
}
