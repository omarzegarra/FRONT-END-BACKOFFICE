import * as yup from "yup";

export const planContableMaestroSchema = yup.object({
    cuenta: yup.string(),
    tipoCuenta: yup.string().nullable(),
    estadoCuenta: yup.string().nullable()
});

export const nuevaCuentaMaestraSchema = yup.object({
    elemento: yup.string().required("El elemento es requerido").matches(/^\d$/, "Debe tener 1 dígito"),
    rubroCta: yup.string().required("El rubro o cuenta es requerida").matches(/^\d$/, "Debe tener 1 dígito"),
    subCuenta: yup.string().required("La subcuenta es requerida").matches(/^\d$/, "Debe tener 1 dígitos"),
    divisionaria: yup.string().required("La divisionaria es requerida").matches(/^\d$/, "Debe tener 1 dígitos"),
    subDivisionaria: yup.string().required("La sub divisionaria es requerido").matches(/^\d{2}$/, "Debe tener 2 dígitos"),
    as400: yup.string().required("La cuenta AS400 es requerido").matches(/^\d{4}$/, "Debe tener 4 dígitos"),
    nombreCuenta: yup.string().required("EL nombre de la cuenta es requerido").trim().max(40, "Máximo 40 caracteres"),
    tipoCuentaNueva: yup.string().required("El tipo de cuenta es requerido").oneOf([ "T", "M" ])
});
export type PlanContableMaestroSchema = yup.InferType<typeof planContableMaestroSchema>;
export type NuevaCuentaMaestraSchema = yup.InferType<typeof nuevaCuentaMaestraSchema>;