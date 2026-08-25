import * as yup from 'yup';

export const orderFormatSchema = yup.object().shape({
  format: yup.string().required('El formato es requerido'),
  operationType: yup.string().required('El tipo de operación es requerido'),
  customer: yup.string().required('El cliente es requerido'),
  addPage: yup.boolean(),
  date: yup.string().required('La fecha es requerida'),
});

export type OrderFormatSchema = yup.InferType<typeof orderFormatSchema>;