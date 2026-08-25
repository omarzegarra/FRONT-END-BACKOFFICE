import * as yup from "yup";

export const registerOfficerSchema = yup.object().shape({
  company: yup
    .string()
    .notOneOf([" "], "Este campo no puede estar vacío")
    .required("Campo requerido"),
  officer: yup
    .array()
    .of(yup.string().required())
    .min(1, "Seleccione al menos un oficial")
    .required("Campo requerido"),
});

export type RegisterOfficerSchema = yup.InferType<typeof registerOfficerSchema>;
