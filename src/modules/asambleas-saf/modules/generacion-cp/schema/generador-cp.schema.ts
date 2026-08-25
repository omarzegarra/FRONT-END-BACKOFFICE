import * as yup from "yup";

export const genCartaPoderReqSchema = yup.object().shape({
    anio: yup.number().required(),
    funcionario: yup.string(),
    fechaCierre: yup.string().transform((value, originalValue) => {
        return originalValue === null ? "" : value
    }).required(),
    cliente: yup.string(),
    fondo: yup.string(),
    estado: yup.string()
});

export type GenCartaPoderReqSchema = yup.InferType<typeof genCartaPoderReqSchema>;

