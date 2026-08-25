import * as yup from 'yup';

export const usuarioParticipeSchema = yup.object().shape({
    usuarioParticipe: yup.string().required("El usuario es requerido"),
    ordenValidador: yup.string().required("El orden es requerido"),
    rol: yup.string().required("El rol es requerido")
});
export type UsuarioParticipeSchemaType = yup.InferType<typeof usuarioParticipeSchema>;