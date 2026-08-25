import * as yup from 'yup';

export const tipoServicioSchema = yup.object().shape({
    nombreTipoServicio: yup.string().required("El nombre del tipo de servicio es requerido"),
    nombreEmpresa: yup.string().required("El nombre de la empresa es requerido"),
    ruc: yup.string().required("El ruc es  requeridi")
});
export const tipoServicioEditSchema = yup.object({
    nombreTipoServicio: yup.string().required("Campo requerido"),
    nombreEmpresa: yup.string().optional().default(""),
    ruc: yup.string().optional().default("")
});
export type TipoServicioSchemaType = yup.InferType<typeof tipoServicioSchema>;