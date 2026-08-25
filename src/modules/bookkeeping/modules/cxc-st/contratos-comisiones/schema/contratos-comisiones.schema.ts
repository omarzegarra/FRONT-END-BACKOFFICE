import * as yup from "yup";

export const contratosComisionesSchema = yup.object({
    cliente: yup.string().optional(),
    patrimonio: yup.string().optional(),
    estado: yup.string().optional()

});
export type ContratosComisionesSchema = yup.InferType<typeof contratosComisionesSchema>;