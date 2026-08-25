import * as yup from 'yup';

export const sherPointSchema = yup.object().shape({
    tipoArchivo: yup.string().required("El tipo de documento es requerido"),
    descripcion: yup.string().optional()
});
export type SherPointSchemaType = yup.InferType<typeof sherPointSchema>;