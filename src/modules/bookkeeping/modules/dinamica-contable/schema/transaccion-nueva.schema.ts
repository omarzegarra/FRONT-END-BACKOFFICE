import * as yup from "yup";

export const transaccionNuevaSchema = yup.object({
    codigoTransaccion: yup.number()
        .typeError("El código debe ser un número")
        .required("El código es requerido"),
    nombre: yup.string().required("El nombre es requerido"),
    moneda: yup.string().required("La moneda es requerida"),
    debe: yup.array(
        yup.object({ cuenta: yup.string(), banco: yup.string() })
    ).default([{ cuenta: "", banco: "" }]),
    haber: yup.array(
        yup.object({ cuenta: yup.string(), banco: yup.string() })
    ).default([{ cuenta: "", banco: "" }]),
});

export type TransaccionNuevaSchema = yup.InferType<typeof transaccionNuevaSchema>;