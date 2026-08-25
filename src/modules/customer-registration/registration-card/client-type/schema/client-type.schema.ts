import * as yup from "yup";

export const typeClientSchema = yup.object().shape({
  typeClient: yup.string().required("Tipo de persona es requerido"),
});

export type TypeClientSchema = yup.InferType<typeof typeClientSchema>;
