import * as yup from 'yup';

export const cxcSTSchema = yup.object().shape({
    dateFrom: yup.string().required('La fecha desde es obligatoria'),
    dateTo: yup.string().required('La fecha hasta es obligatoria'),
});

export type CxcSTSchema = yup.InferType<typeof cxcSTSchema>;
