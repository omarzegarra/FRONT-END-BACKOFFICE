import * as yup from "yup";

export const basePEPSchema = yup.object({
  isPEP: yup
    .string()
    .oneOf(["0", "1"], "Valor inválido"),

  typeLinkage: yup.string().optional(),
  arrayLinkageFamily: yup.array().notRequired(),
  arrayLinkageJuridical: yup.array().notRequired(),
});

export interface LinkageFamily {
  documentType: string;
  documentNumber: string;
  firstName: string;
  paternalLastName: string;
  maternalLastName: string;
  relationshipType: string;
}

export interface LinkageJuridical {
  ruc: string;
  businessName: string;
  participationPercentage: string;
  vinculation: string;
}
export type BasePEPType = yup.InferType<typeof basePEPSchema>;