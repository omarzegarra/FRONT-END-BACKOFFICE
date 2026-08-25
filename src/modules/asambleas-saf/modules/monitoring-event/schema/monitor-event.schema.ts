import * as yup from "yup";

export const monitorEventReqSchema = yup.object().shape({
    anio: yup.string().required(),
    convocatoriaId: yup.string().required(),
    requiredQuorum: yup.string(),
    currentQuorum: yup.string(),
    registranteId: yup.string(),
    status: yup.string()
});

export type MonitorEventReqSchema = yup.InferType<typeof monitorEventReqSchema>;

