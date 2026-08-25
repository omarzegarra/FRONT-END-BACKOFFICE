import * as yup from "yup";

export const typePersonSchema = yup.object().shape({
  typePerson: yup.string().required("Tipo de persona es requerido"),
});

export type TypePersonSchema = yup.InferType<typeof typePersonSchema>;
