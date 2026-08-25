import * as yup from "yup";

export const asistentesReqSchema = yup.object().shape({
    anio: yup.number(),
    asambleaConvId: yup.string().required(),
    fechaAsamblea: yup.string().required(),
    registranteId: yup.string()
});

export type AsistentesReqSchema = yup.InferType<typeof asistentesReqSchema>;

