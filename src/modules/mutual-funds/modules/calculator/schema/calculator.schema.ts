import * as yup from "yup";

export const calculatorSchema = yup.object().shape({
  participant: yup.string().trim().required().nonNullable(),
  investmentFund: yup.string().required().nonNullable(),
  operationType: yup.string().required().nonNullable(),
  quotasAmount: yup.number().nonNullable(),
  quotaValue: yup.number().nonNullable(),
  grossAmount: yup.number().nonNullable(),
  redemptionFee: yup.number().nonNullable(),
  incomeTax: yup.number().nonNullable(),
  averageCost: yup.number().nonNullable(),
  netAmount: yup.number().nonNullable(),
});

export type CalculatorFormSchema = yup.InferType<typeof calculatorSchema>;