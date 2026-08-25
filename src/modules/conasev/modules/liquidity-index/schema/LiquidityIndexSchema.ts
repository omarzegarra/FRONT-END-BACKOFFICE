import * as yup from 'yup';

export const liquidityIndexSchema = yup.object().shape({
  fileDate: yup.string().required('La fecha de archivo es obligatoria.'),
});

export type LiquidityIndexSchemaType = yup.InferType<typeof liquidityIndexSchema>;