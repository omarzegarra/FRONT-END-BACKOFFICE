import * as yup from "yup";

export const movimientosContablesSchema = yup.object({
    patrimonio: yup.string(),
    anio: yup.string(),
    mes: yup.string(),
    dia: yup.string(),
    comprobante: yup.string(),
    transacciones: yup.string(),

    compro: yup.string(),
    fecha: yup.string()
});
export type MovimientosContablesSchema = yup.InferType<typeof movimientosContablesSchema>;