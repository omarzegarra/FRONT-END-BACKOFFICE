import * as yup from 'yup';

export const intermediateAmountSchema = yup.object().shape({
  fileDate: yup.string().required('La fecha de archivo es obligatoria.'),
});

export type IntermediateAmountSchemaType = yup.InferType<typeof intermediateAmountSchema>;