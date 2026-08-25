
import { ISignatoryCorporateUpdateRequest } from "../../../interfaces/signature-corp-request.interface";
import { EditSignatureSchema } from "../schema/edit-signature.schema";

interface Props extends EditSignatureSchema {
	idSigner: string,
	companyCode: string;
}

export const formatUpdateSignatureAdapter = (data: Props): ISignatoryCorporateUpdateRequest => {
	return {
		idFirmante: data.idSigner,
		nombre: data.name,
		cargo: data.charge,
		tipoDoc: data.docType,
		nroDoc: data.docNumber,
		email: data.email,
		codigoEmpresa: data.companyCode,
	};
};