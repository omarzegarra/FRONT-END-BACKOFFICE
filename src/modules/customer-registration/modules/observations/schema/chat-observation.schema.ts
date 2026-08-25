import * as yup from "yup";

export const chatObservationSchema = yup.object().shape({
  message: yup.string().required("Message is required"),
  files: yup.array().of(yup.mixed<File>()).optional(),
});

export type ChatObservationSchema = yup.InferType<typeof chatObservationSchema>;
