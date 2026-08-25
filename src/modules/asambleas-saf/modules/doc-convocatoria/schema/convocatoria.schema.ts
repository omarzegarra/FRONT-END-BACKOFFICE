import * as yup from "yup";

export const gestionConvocatoriaReqSchema = yup.object().shape({
    anio: yup.number().required(),
    fondo: yup.string(),
    fAvisoConv: yup.string().required()
});

export type GestionConvReqSchema = yup.InferType<typeof gestionConvocatoriaReqSchema>;

