import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { ICatalogRelatedResponse, IMassiveUploadFormatResponse, IParentescoRef, IRejected, IRejectedFormat, IRelated, IRelatedByIdBody, IRelatedByIdBodyFormat, IRelatedFormat, IRelatedRegisterBody, IRelatedUpdateBody, IUploadMasiveResponse, IValidationError } from "../interfaces/related-management.interface";
import { RelatedManagementData } from "../schema/related-management.schema";

export const mapCatalogRelatedToFormat = (
  data: ICatalogRelatedResponse[]
): ISelectOptionGlobal[] => {
  return data.map((item) => ({
    value: String(item.id),
    label: item.descripcion,
  }));
};

export const mapRelatedToFormat = (relations: IRelated[]): IRelatedFormat[] => {
  return relations.map((related) => ({
    id: related.id,
    company: related.empresa,
    workingCompany: related.empresaLaboral,
    affiliationType: related.tipoVinculacion,
    documentType: related.tipoDocumento,
    documentNumber: related.numeroDocumento,
    name: related.nombre,
    personType: related.tipoPersona,
    relation: related.relacion,
    position: related.cargo,
    country: related.pais,
    ownershipPercentage: related.porcentajeParticipacion,
    status: related.estado,
    linkageSubtype: related.subTipo,
    financing: related.financiamiento,
    financingCurrency: related.moneda,
    financingAmount: related.importe
  }))
};

// Vinculación Parentesco: si el checkbox está desmarcado no se envía la
// lista, sin importar qué haya quedado en el sub-formulario -- el mismo gate
// se refuerza en backend (ver SP_GUARDAR_EDITAR_VINCULADO_V4).
const mapFamilyLinkageRefsToBody = (
  familyLinkage: boolean,
  familyLinkageRefs?: { documentType?: string; documentNumber?: string; name?: string }[]
): IParentescoRef[] | undefined => {
  if (!familyLinkage || !familyLinkageRefs?.length) return undefined;
  const refs = familyLinkageRefs
    .filter((ref) => ref.documentType && ref.documentNumber)
    .map((ref) => ({
      tipoDocumento: Number(ref.documentType),
      numeroDocumento: ref.documentNumber as string,
      nombre: ref.name?.trim() || undefined,
    }));
  return refs.length ? refs : undefined;
};

interface IRelatedRegister extends RelatedManagementData {
  codusu: string
}

export const mapFormDataToRelatedRegisterBody = (formData: IRelatedRegister): IRelatedRegisterBody => {
  return {
    tipoDocumento: formData.typeDocument,
    numeroDocumento: formData.documentNumber,
    nombreCompleto: formData.socialReason,
    codigoPais: formData.country,
    codigoEmpresa: +formData.company,
    listaCodigoEmpresasVinculadas: formData.whatCompanyIsLinked.map((company: string) => parseInt(company, 10)),
    tipoVinculacionId: formData.typeVinculation,
    relacionId: formData.relation ? +formData.relation : undefined,
    cargoId: formData.charge ? +formData.charge : undefined,
    porcentajeParticipacion: formData.percentageParticipation ?? 0,
    fechaInicio: formData.startDate,
    fechaFin: formData.endDate,
    codusu: formData.codusu,
    estado: formData.state,
    subTipo: formData?.linkageSubtype,
    financiamiento: formData?.isFinanced ? 'S' : 'N',
    moneda: formData?.financingCurrency ? formData.financingCurrency.substring(0, 2) : null,
    importe: formData?.financingAmount,
    tipoPersona: formData.personType ? +formData.personType : undefined,
    listaEmpresasLaborales: formData.workingCompany ? [Number(formData.workingCompany)] : [],
    vinculacionParentesco: !!formData.familyLinkage,
    parentescos: mapFamilyLinkageRefsToBody(formData.familyLinkage, formData.familyLinkageRefs),
    criterioVinculacion: formData.linkageCriteria,
  };
};

interface IRelatedUpdate extends RelatedManagementData {
  codusu: string,
  codPerson: number
}

export const mapFormDataToRelatedUpdateBody = (formData: IRelatedUpdate): IRelatedUpdateBody => {
  return {
    idPersona: formData.codPerson,
    tipoDocumento: formData.typeDocument,
    numeroDocumento: formData.documentNumber,
    nombreCompleto: formData.socialReason,
    codigoPais: formData.country,
    codigoEmpresa: +formData.company,
    listaCodigoEmpresasVinculadas: formData.whatCompanyIsLinked.map((company: string) => parseInt(company, 10)),
    tipoVinculacionId: formData.typeVinculation,
    relacionId: formData.relation ? +formData.relation : undefined,
    cargoId: formData.charge ? +formData.charge : undefined,
    porcentajeParticipacion: formData.percentageParticipation ?? 0,
    fechaInicio: formData.startDate,
    fechaFin: formData.endDate,
    codusu: formData.codusu,
    estado: formData.state,
    subTipo: formData?.linkageSubtype,
    financiamiento: formData?.isFinanced ? 'S' : 'N',
    moneda: formData?.financingCurrency ? formData.financingCurrency : null,
    importe: formData?.financingAmount,
    tipoPersona: formData.personType ? +formData.personType : undefined,
    listaEmpresasLaborales: formData.workingCompany ? [Number(formData.workingCompany)] : [],
    vinculacionParentesco: !!formData.familyLinkage,
    parentescos: mapFamilyLinkageRefsToBody(formData.familyLinkage, formData.familyLinkageRefs),
    criterioVinculacion: formData.linkageCriteria,
  };
};

export const mapToRelatedToFormat = (rawData: IRelatedByIdBody): IRelatedByIdBodyFormat => {
  return {
    linkageId: rawData.idVinculacion,
    personId: rawData.idPersona,
    documentType: rawData.tipoDocumento,
    companyCode: rawData.codigoEmpresa,
    documentNumber: rawData.numeroDocumento,
    fullName: rawData.nombreCompleto,
    countryCode: rawData.codigoPais,
    linkageTypeId: rawData.tipoVinculacionId,
    relationId: rawData.relacionId,
    positionId: rawData.cargoId,
    participationPercentage: rawData.porcentajeParticipacion,
    startDate: rawData.fechaInicio,
    endDate: rawData.fechaFin,
    status: rawData.estado,
    linkedCompanies: rawData.empresasVinculadas.map((companyId: string) => companyId),
    isFinanced: rawData.financiamiento == 'S',
    financingCurrency: rawData.moneda,
    financingAmount: rawData.importe,
    linkageSubtype: rawData.subTipo,
    personType: rawData.tipoPersona ? String(rawData.tipoPersona) : "",
    workingCompany: rawData.listaEmpresasLaborales?.length ? String(rawData.listaEmpresasLaborales[0]) : "",
    linkageCriteria: rawData.criterioVinculacion ?? "",
    rejectionReason: rawData.motivoRechazo,
    familyLinkage: !!rawData.vinculacionParentesco,
    familyLinkageRefs: (rawData.parentescos ?? []).map((ref) => ({
      documentType: String(ref.tipoDocumento),
      documentNumber: ref.numeroDocumento,
      name: ref.nombreAsociado,
    })),
  }
};

export function mapUploadResponseToEnglish(data: IUploadMasiveResponse): IMassiveUploadFormatResponse {
  return {
    totalRows: data.totalFilas,
    inserted: data.insertados,
    updated: data.actualizados,
    unchanged: data.sinCambios,
    skipped: data.omitidos,
    validationErrors: data.erroresValidacion.map((err: IValidationError) => ({
      row: err.fila,
      field: err.campo,
      message: err.mensaje
    })),
    insertionErrors: data.erroresInsercion.map((err: IValidationError) => ({
      row: err.fila,
      field: err.campo,
      message: err.mensaje
    })),
    updatedRows: (data.filasActualizadas ?? []).map((item) => ({
      row: item.fila,
      documentNumber: item.numeroDocumento,
      name: item.nombre,
    })),
  };
}

export const mapRejectedToFormat = (rows: IRejected[]): IRejectedFormat[] => {
  return rows.map((row) => ({
    id: row.idVinculacion,
    company: row.empresa,
    documentType: row.tipoDocumento,
    documentNumber: row.numeroDocumento,
    name: row.nombre,
    position: row.cargo,
    rejectionReason: row.motivoRechazo,
    rejectionDate: row.fechaRechazo,
    rejectedBy: row.rechazadoPor,
    requestedBy: row.usuarioSolicitante,
    rejectionCount: row.vecesRechazado,
    rejectionType: row.tipoRechazo === "ELIMINACION" ? "ELIMINACION" : "EDICION",
  }));
};

export function mapCurrencyToFormat(item: {label:string, value:string}) {
  return {...item, value: item.value.substring(0,2)}
}

