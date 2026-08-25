import { IGetListRequirementsJuridicalResponse, IGetListRequirementsJuridicalResponseFormat, Requirement, RequirementFormat,  } from "modules/customer-registration/interface/response/get-list-requirements-juridica";

export const mapRequisitoToRequirement = (requisito: Requirement): RequirementFormat => {
  return {
    requirementCode: requisito.codigoRequisito,
    requirementKey: requisito.requisito,
    title: requisito.label,
    description: requisito.descripcion,
    order: requisito.orden,
    sectionId: requisito.seccionId,
    attachmentPath: requisito.pathAdjunto,
    attachmentDate: requisito.fechaAdjunto,
    isEditable: requisito.esEditable,
    isActive: requisito.activo,
    requisiteType: requisito.requisito,
    isOptional: requisito.opcional ?? false,
  };
};

export const mapSeccionToDocumentSection = (
  seccion: IGetListRequirementsJuridicalResponse
): IGetListRequirementsJuridicalResponseFormat => {
  return {
    section: seccion.seccion,
    requirements: seccion.requisitos.map(mapRequisitoToRequirement),
  };
};