import * as yup from "yup";

export const registrarMovimientoContableSchema = yup.object({
    patrimonio: yup.string().required("Patrimonio requerido"),
    transaccion: yup.string().required("Transacción requerida"),
    // moneda: yup.string().required("Moneda requerida"),
    monto: yup.number().typeError("Monto inválido").moreThan(0, "El monto debe ser mayor a 0").optional(),
    referencia: yup.number().typeError("Referencia inválida").required("Referencia requerida"),
    descripcion: yup.string().required("Descripción requerida"),
    tipoCambio: yup.number().typeError("Tipo de cambio inválido").moreThan(0, "El tipo de cambio debe ser mayor a 0").required("Tipo de cambio requerido"),
    fechaIngreso: yup.string().required("Fecha de ingreso es requerida"),
    detalles: yup.array(yup.object({
        cuenta: yup.string(),
        tipo: yup.string().optional(),
        monto: yup.number().typeError("Monto inválido").optional(),
        debe: yup.number().typeError("Monto inválido").optional(),
        haber: yup.number().typeError("Monto inválido").optional(),
        debeMe: yup.number().typeError("Monto ME inválido").optional(),
        haberMe: yup.number().typeError("Monto ME inválido").optional(),
    })).optional()
});
export type RegistrarMovimeintoContableSchema = yup.InferType<typeof registrarMovimientoContableSchema>;