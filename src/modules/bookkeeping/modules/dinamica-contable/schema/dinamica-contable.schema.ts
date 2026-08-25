import * as yup from "yup";

export const dinamicaContableSchema = yup.object({
    transacciones: yup.string(),
    moneda: yup.string(),
    patrimonio: yup.string()
});
export type DinamicaContableSchema = yup.InferType<typeof dinamicaContableSchema>;