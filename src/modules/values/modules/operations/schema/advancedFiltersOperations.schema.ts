import * as yup from "yup";

export const addvancedFiltersOperationsSchema = yup.object().shape({
  documentNumber: yup.string(),
  investment: yup.string(),
  issueDate: yup.string(),
  expirationDate: yup.string(),
});

export type AddvancedFiltersOperationsSchema = yup.InferType<typeof addvancedFiltersOperationsSchema>;