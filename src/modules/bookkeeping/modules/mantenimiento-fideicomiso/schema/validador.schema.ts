import * as yup from 'yup';

export const validadorSchema = yup.object().shape({
    cantidadValidadores: yup.string().required("La cantidad de validadores es requerido"),
    correo: yup.string().required("El correo es requerido")
});
export type ValidadorSchemaType = yup.InferType<typeof validadorSchema>;