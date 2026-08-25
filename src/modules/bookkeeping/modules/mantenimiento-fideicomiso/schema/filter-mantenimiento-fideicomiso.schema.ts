import * as yup from "yup";

export const filterMantenimientoFideicomisoSchema = yup.object().shape({
    companyCode: yup.string()
});
export type FilterMantenimientoFideicomisoSchema = yup.InferType<typeof filterMantenimientoFideicomisoSchema>;