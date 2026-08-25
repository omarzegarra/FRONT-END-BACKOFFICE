import * as yup from 'yup';
export const filterTipoServicioFideicomisoSchema = yup.object().shape({
    tipoServicio: yup.string().required("El tipo de servicio es requerido")
});
export type FilterTipoServicioFideicomisoSchema = yup.InferType<typeof filterTipoServicioFideicomisoSchema>;