import * as yup from "yup";

export const userFilterSchema = yup.object().shape({
  dni: yup.string(),
  name: yup.string(),
  lastName: yup.string(),
  email: yup.string(),
});

export type UserFilterSchema = yup.InferType<typeof userFilterSchema>