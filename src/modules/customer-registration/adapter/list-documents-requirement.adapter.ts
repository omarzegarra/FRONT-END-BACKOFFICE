import { IListDocumentsRequirements, IListDocumentsRequirementsFormat } from "../interface/list-documents-requirements.interface";

export const listDocumentsRequirementAdapter = (data: IListDocumentsRequirements[]): IListDocumentsRequirementsFormat[] => {
	return data.map(req => ({
		key: req.clave,
		description: req.descripcion,
		documentType: req.tipoDocumento,
		requirementCode: req.codRequisito,
		shortDescription: req.descripcionCorta,
	}));
};
