import * as yup from "yup";

export const advancedFiltersFormSchema = yup.object().shape({
  officer: yup.string(),
  cavaliCode: yup.string(),
});

export type AdvancedFiltersFormSchema = yup.InferType<typeof advancedFiltersFormSchema>;