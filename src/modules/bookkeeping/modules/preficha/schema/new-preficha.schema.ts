import * as yup from 'yup';

export const prefichaSchema = yup.object().shape({
    documentoNumero: yup.string().required("Número de Documento es requerido"),
    apellidoPaterno: yup.string().required("Apellido Paterno es requerido"),
    apellidoMaterno: yup.string().required("Apellido Materno es requerido"),
    nombre: yup.string().required("Nombres es requerido"),
    telefono: yup.string(),
    celular: yup.string().required("Celular es requerido"),
    email: yup.string().required("Email es requerido").email("Email inválido"),
    paisNacionalidad: yup.string().required("País de Nacionalidad es requerido"),
    paisDomicilio: yup.string().required("País Domicilio es requerido"),
    departamento: yup.string().when("paisDomicilio", {
        is: "PE",
        then: (schema) => schema.required("Departamento es requerido"),
        otherwise: (schema) => schema.notRequired(),
    }),
    provincia: yup.string().when("paisDomicilio", {
        is: "PE",
        then: (schema) => schema.required("Provincia es requerida"),
        otherwise: (schema) => schema.notRequired(),
    }),
    distrito: yup.string().when("paisDomicilio", {
        is: "PE",
        then: (schema) => schema.required("Distrito es requerido"),
        otherwise: (schema) => schema.notRequired(),
    }),
    direccion: yup.string().required("Dirección es requerida"),
    fideicomiso: yup.string().required("Fideicomiso es requerido"),
    ordenValidador: yup.string().required("Orden Validador es requerido"),
    rol: yup.string(),
});

export type PrefichaSchemaType = yup.InferType<typeof prefichaSchema>;