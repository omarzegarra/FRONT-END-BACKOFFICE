import * as yup from "yup";

export const asistenciaPreviewReqSchema = yup.object().shape({
    anio: yup.number().required(),
    fondo: yup.string().required(),
    fechaAsamblea: yup.string().required(),
    nroDocumento: yup.string(),
    statusRegister: yup.string().required()
});

export type AsistenciaPreviewReqSchema = yup.InferType<typeof asistenciaPreviewReqSchema>;

