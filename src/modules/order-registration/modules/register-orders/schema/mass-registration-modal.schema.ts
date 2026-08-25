import * as yup from "yup";

export const massRegistrationSchema = yup.object().shape({
  files: yup
    .mixed<File | Blob>()
    .required("El archivo es obligatorio")
});

export type MassRegistrationSchema = yup.InferType<typeof massRegistrationSchema>;