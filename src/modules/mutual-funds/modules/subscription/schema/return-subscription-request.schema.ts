import * as yup from "yup";

export const returnSubscriptionSchema = yup.object().shape({
  observation: yup.string().nullable(),
});

export type ReturnSubscriptionSchema = yup.InferType<typeof returnSubscriptionSchema>;