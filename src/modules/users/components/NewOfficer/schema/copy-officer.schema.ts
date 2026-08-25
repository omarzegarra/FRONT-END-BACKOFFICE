import * as yup from "yup";

export const copyOfficerSchema = yup.object().shape({
  companyCopy: yup
    .string()
    .notOneOf([" "], "Este campo no puede estar vacío")
    .required("Campo requerido"),
  userCopy: yup.string().required("Campo requerido"),
});

export type CopyOfficerSchema = yup.InferType<typeof copyOfficerSchema>;
