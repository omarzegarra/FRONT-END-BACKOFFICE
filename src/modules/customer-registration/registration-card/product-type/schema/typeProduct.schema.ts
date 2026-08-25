import * as yup from "yup";

export const typeProductSchema = yup.object().shape({
  typeProduct: yup
    .string()
    .required("Tipo de producto es requerido")
});

export type TypeProductSchema = yup.InferType<typeof typeProductSchema>;