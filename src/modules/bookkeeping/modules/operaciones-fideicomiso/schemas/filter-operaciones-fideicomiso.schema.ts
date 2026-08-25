import * as yup from "yup";

export const filterOperacionesFideicomisoSchema = yup.object().shape({
    company: yup.string(),
    estado: yup.string()
});
export type FilterOperacionesFideicomisoSchema = yup.InferType<typeof filterOperacionesFideicomisoSchema>;