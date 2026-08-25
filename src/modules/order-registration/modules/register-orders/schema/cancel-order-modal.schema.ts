import * as yup from "yup";

export const cancelOrderModalSchema = yup.object().shape({
  reason: yup.string().required("Reason is required"),
});

export type CancelOrderModalSchemaType = yup.InferType<typeof cancelOrderModalSchema>;