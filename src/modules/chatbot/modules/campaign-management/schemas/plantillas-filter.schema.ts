import * as yup from 'yup';

export const plantillasFilterSchema = yup.object().shape({
  search: yup.string().optional().default(''),
  estado: yup.string().optional().default(''),
  categoria: yup.string().optional().default(''),
});

export type PlantillasFilterSchema = yup.InferType<typeof plantillasFilterSchema>;
