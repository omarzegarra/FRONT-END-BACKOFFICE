import * as yup from "yup";

export const registerRequestFormSchema = yup.object().shape({
  participant: yup.string().trim().required().nonNullable(),
  investmentFund: yup.string().required().nonNullable(),
  official: yup.string(),
  currency: yup.string(),
  investmentAmount: yup.string()
});

export type RegisterRequestFormSchema = yup.InferType<typeof registerRequestFormSchema>;