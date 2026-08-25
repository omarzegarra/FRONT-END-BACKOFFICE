import * as yup from "yup";

export const reportesContablesSchema = yup.object({
    patrimonio: yup.string(),
    periodo: yup.string()
});
export type ReportesContablesSchema = yup.InferType<typeof reportesContablesSchema>;