import * as yup from "yup";

export const planCuentasSchema = yup.object({
    patrimonio: yup.string().required("Seleccione un patrimonio"),
    cuenta: yup.string().nullable(),
    zona: yup.string().nullable(),
    tipo: yup.string().nullable()
});
export type PlanCuentasSchema = yup.InferType<typeof planCuentasSchema>;