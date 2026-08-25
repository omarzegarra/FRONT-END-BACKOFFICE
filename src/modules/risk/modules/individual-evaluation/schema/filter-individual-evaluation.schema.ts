import * as yup from "yup";
export const filterIndividualEvaluationSchema = yup.object({
  ruc: yup.string(),
  date: yup.string(),
  requiredCoril: yup.string(),
});
export type FilterIndividualEvaluationSchema = yup.InferType<
  typeof filterIndividualEvaluationSchema
>;
