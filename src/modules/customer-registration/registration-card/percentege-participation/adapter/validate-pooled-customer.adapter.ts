import { IValidatePooledCustomerBody } from "../interface/validate-pooled-customer.interface";
import { CustomerParticipant } from "../schema/pooled-customers.schema";

export const validatePooledCustomerAdapter = (
  data: CustomerParticipant[],
  company: string,
  clientCode: string
): IValidatePooledCustomerBody => {
  return {
    codigoCliente : clientCode,
    codigoEmpresa: company,
    mancTipoDocumentoPrincipal: data[0].documentType,
    mancNroDocumentoPrincipal: data[0].documentNumber,
    mancTipoDocumento2: data[1]?.documentType || "",
    mancNroDocumento2: data[1]?.documentNumber || "",
    mancTipoDocumento3: data[2]?.documentType || "",
    mancNroDocumento3: data[2]?.documentNumber || "",
    mancTipoDocumento4: data[3]?.documentType || "",
    mancNroDocumento4: data[3]?.documentNumber || "",
    mancTipoDocumento5: data[4]?.documentType || "",
    mancNroDocumento5: data[4]?.documentNumber || "",
  };
};
