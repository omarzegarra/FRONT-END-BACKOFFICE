import * as yup from "yup";

export const formQuantitySchema = yup.object().shape({
  quantity: yup
    .string()
    .required("La cantidad es requerida")
    .matches(/^[1-9][0-9]*$/, "La cantidad debe ser un número válido"),
});

export type FormQuantitySchemaType = yup.InferType<typeof formQuantitySchema>;