import {
  ILoteDetailRow,
  ILoteDetailRowFormat,
  IPendingIndividual,
  IPendingIndividualFormat,
  IPendingLote,
  IPendingLoteFormat,
} from "../interfaces/approval-management.interface";

export const mapPendingIndividualToFormat = (rows: IPendingIndividual[]): IPendingIndividualFormat[] => {
  return rows.map((row) => ({
    id: row.idVinculacion,
    company: row.empresa,
    workingCompany: row.empresaLaboral,
    linkedCompanies: row.empresasVinculadas,
    linkageType: row.tipoVinculacion,
    linkageSubtype: row.subTipo,
    documentType: row.tipoDocumento,
    documentNumber: row.numeroDocumento,
    name: row.nombre,
    personType: row.tipoPersona,
    relation: row.relacion,
    position: row.cargo,
    isFinanced: row.financiamiento === "S",
    financingCurrency: row.moneda,
    financingAmount: row.importe,
    ownershipPercentage: row.porcentajeParticipacion,
    country: row.pais,
    status: row.estado,
    startDate: row.fechaInicio,
    endDate: row.fechaFin,
    requestDate: row.fechaSolicitud,
    requestedBy: row.usuarioSolicitante,
    familyLinkage: row.vinculacionParentesco,
    familyLinkageRefs: row.parentescos ?? [],
    linkageCriteria: row.criterioVinculacion,
  }));
};

export const mapPendingLotesToFormat = (rows: IPendingLote[]): IPendingLoteFormat[] => {
  return rows.map((row) => ({
    id: row.idLote,
    fileName: row.nombreArchivo,
    requestedBy: row.usuarioSolicitante,
    requestDate: row.fechaSolicitud,
    totalRows: row.totalRegistros,
    pending: row.pendientes,
    approved: row.aprobados,
    rejected: row.rechazados,
  }));
};

export const mapLoteDetailToFormat = (rows: ILoteDetailRow[]): ILoteDetailRowFormat[] => {
  return rows.map((row) => ({
    id: row.idVinculacion,
    company: row.empresa,
    workingCompany: row.empresaLaboral,
    linkedCompanies: row.empresasVinculadas,
    linkageType: row.tipoVinculacion,
    linkageSubtype: row.subTipo,
    documentType: row.tipoDocumento,
    documentNumber: row.numeroDocumento,
    name: row.nombre,
    personType: row.tipoPersona,
    relation: row.relacion,
    position: row.cargo,
    isFinanced: row.financiamiento === "S",
    financingCurrency: row.moneda,
    financingAmount: row.importe,
    ownershipPercentage: row.porcentajeParticipacion,
    country: row.pais,
    status: row.estado,
    startDate: row.fechaInicio,
    endDate: row.fechaFin,
    requestDate: row.fechaSolicitud,
    requestedBy: row.usuarioSolicitante,
    familyLinkage: row.vinculacionParentesco,
    familyLinkageRefs: row.parentescos ?? [],
    linkageCriteria: row.criterioVinculacion,
  }));
};
