import * as yup from 'yup';

export const activeTypeSchema = yup.object().shape({
	assetCode: yup.string().required('El código del bien es requerido'),
	assetName: yup.string().required('El nombre del bien es requerido'),
	description: yup.string().required('La descripción es requerida'),
	depreciationPercentage: yup.string().required('El porcentaje de depreciación es requerido')
});

export type ActiveTypeSchema = yup.InferType<typeof activeTypeSchema>;