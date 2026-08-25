import * as yup from "yup";

export const formGenerateform1666Schema = yup.object().shape({
  year: yup 
    .string()
    .required("El año es requerido"),
  month: yup
    .string()
    .required("El mes es requerido")
});

export type FormGenerateform1666Schema = yup.InferType<typeof formGenerateform1666Schema>;

export const fileGenerateForm166Schema = yup.object().shape({
  year: yup 
    .string()
    .required("El año es requerido"),
  month: yup
    .string()
    .required("El mes es requerido"),
  file: yup
    .mixed<File>()
    .required("El archivo es requerido")
})

export type FileGenerateForm166Schema = yup.InferType<typeof fileGenerateForm166Schema>;