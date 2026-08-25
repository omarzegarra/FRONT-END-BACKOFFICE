import * as yup from "yup";

export const ejecutarMotorContableSchema = yup.object({
    patrimonio: yup.string().required("Patrimonio requerido"),
    transaccion: yup.string().required("Transacción requerida"),
    moneda: yup.string().required("Moneda requerida"),
    monto: yup.number().typeError("Monto inválido").moreThan(0, "El monto debe ser mayor a 0" ).required("Monto requerido"),
    referencia: yup.number().typeError("Referencia inválida").required("Referencia requerida"),
    descripcion: yup.string().required("Descripción requerida"),
    tipoCambio: yup.number().typeError("Tipo de cambio inválido").moreThan(0, "El tipo de cambio debe ser mayor a 0").required("Tipo de cambio requerido")
});
export type EjecutarMotorContableSchema = yup.InferType<typeof ejecutarMotorContableSchema>;