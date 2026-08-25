export interface Requirement {
  codigoRequisito: number;
  requisito: string;
  label: string;
  descripcion: string;
  orden: number;
  seccionId: number;
  pathAdjunto: string;
  fechaAdjunto: string | null;
  esEditable: boolean;
  activo: number;
  opcional?: boolean;
}

export interface IGetListRequirementsJuridicalResponse {
  seccion: string;
  requisitos: Requirement[];
}

export interface RequirementFormat {
  requirementCode: number;
  requirementKey: string;
  requisiteType: string;
  title: string;
  description: string;
  order: number;
  sectionId: number;
  attachmentPath: string;
  attachmentDate: string | null;
  isEditable: boolean;
  isActive: number;
  isOptional: boolean;
}

export interface IGetListRequirementsJuridicalResponseFormat {
  section: string;
  requirements: RequirementFormat[];
}
