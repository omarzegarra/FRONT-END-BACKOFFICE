import * as yup from 'yup';

export const movimientosCxcSchema = yup.object().shape({
    patrimonio: yup.string().required('El patrimonio es obligatorio'),
    dateFrom: yup.string().required('La fecha desde es obligatoria'),
    dateTo: yup.string().required('La fecha hasta es obligatoria'),
    moneda: yup.string().required('La moneda es obligatoria'),
});

export type MovimientosCxcSchema = yup.InferType<typeof movimientosCxcSchema>;
