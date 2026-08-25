import * as yup from "yup";

export const typeAccountSchema = yup.object().shape({
  typeAccount: yup
    .string()
    .required("Tipo de cuenta es requerido"),
  typeOption: yup
    .string()
    .required("Tipo de opción es requerido"),
},
);

export type TypeAccountSchema = yup.InferType<typeof typeAccountSchema>;

export const typeAccountSchemaPatrimony = yup.object().shape({
  typeAccount: yup
    .string()
    .required("Tipo de cuenta es requerido"),
  typeOption: yup
    .string()
    .required("Tipo de opción es requerido"),
});

export type TypeAccountSchemaPatrimony = yup.InferType<typeof typeAccountSchemaPatrimony>;