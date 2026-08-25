import * as yup from 'yup';

export const obligacionesSchema = yup.object().shape({
    company: yup.string().required('La empresa es requerida'),
    tipoObligacion: yup.string().optional(),
    estado: yup.string().optional(),
    fechaDesde: yup.string().optional(),
    fechaHasta: yup.string().optional(),
});

export type ObligacionesSchema = yup.InferType<typeof obligacionesSchema>;