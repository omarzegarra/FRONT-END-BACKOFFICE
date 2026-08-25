import * as yup from "yup";

export const filterPrefichaFideicomisoSchema = yup.object().shape({
    numDocumento: yup.string(),
    nombre: yup.string(),
    estado: yup.string()
});
export type FilterPrefichaFideicomisoSchema = yup.InferType<typeof filterPrefichaFideicomisoSchema>;