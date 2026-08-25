import * as yup from "yup";

export const registrationCardFormSchema = yup.object().shape({
  company: yup.string().nullable(),
  status: yup.string(),
  customerCode: yup.string(),
  lastNames: yup.string(),
  documentNumber: yup.string(),
  dateFrom: yup.string(),
});

export type RegistrationCardFormSchema = yup.InferType<
  typeof registrationCardFormSchema
>;

export const bodyRequestCompaniesSchema = yup.object().shape({
  codUsuario: yup.number(),
  codModulo: yup.number(),
  codOpcion: yup.number(),
});

export type BodyRequestCompaniesSchema = yup.InferType<
  typeof bodyRequestCompaniesSchema
>;

export const bodyRequestRequirementsSchema = yup.object().shape({
  codEmpresa: yup.string(),
  codCliente: yup.string(),
  tipoCliente: yup.string(),
  flagJuridico: yup.string().optional().default("0"),
});

export type BodyRequestRequirementsSchema = yup.InferType<
  typeof bodyRequestRequirementsSchema
>;