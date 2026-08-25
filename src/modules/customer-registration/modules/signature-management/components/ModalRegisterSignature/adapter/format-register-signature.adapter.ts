
import { IRegisterSignatoryCorporateRequest } from "../../../interfaces/signature-corp-request.interface";
import { RegisterSignatureSchema } from "../schema/register-signature.schema";

export const formatRegisterSignatureAdapter = (data: RegisterSignatureSchema): IRegisterSignatoryCorporateRequest => {
	return {
		cargo: data.charge,
		codigoEmpresa: data.company,
		email: data.email,
		nombre: data.name,
		nroDoc: data.docNumber,
		tipoDoc: data.docType
	};
};