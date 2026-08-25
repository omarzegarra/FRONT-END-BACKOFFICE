import * as yup from "yup";

export const transaccionContableSchema = yup.object({
    transaccion: yup.string(),
    cuenta: yup.string(),
    tipoCuenta: yup.string(),
    banco: yup.string(),
    parametro: yup.string(),
    acumuladorMovimiento: yup.string()
});
export type TransaccionContableSchema = yup.InferType<typeof transaccionContableSchema>;