import * as yup from "yup";

export const companyTypeSchema = yup.object().shape({
  company: yup
    .string()
    .required("Campo requerido"),
});

export type CompanyTypeSchema = yup.InferType<typeof companyTypeSchema>;