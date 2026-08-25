import * as yup from "yup";

export const filterRegisterOrdersSchema = yup.object().shape({
  customer: yup.string(),
  issueDate: yup.string().nullable(),
  expirationDate: yup.string().nullable(),
  value: yup.string(),
  broker: yup.array().of(yup.string().required()).default([]),
  priceType: yup.string(),
  status: yup.array().of(yup.string().required()).default([]),
});

export type FilterRegisterOrdersSchema = yup.InferType<typeof filterRegisterOrdersSchema>;