import * as yup from "yup";

export const filterRiskSchema = yup.object({
  ruc: yup.string(),
  companyName: yup.string(),
  registrationDate: yup.string(),
  typeCustomer: yup.string(),
  company: yup.string(),
});

export type FilterRiskSchema = yup.InferType<typeof filterRiskSchema>;
