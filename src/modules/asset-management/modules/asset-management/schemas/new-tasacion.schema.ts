import * as yup from 'yup';

export const tasacionSchema = yup.object().shape({
	tasadorName: yup.string().required('El nombre del tasador es requerido'),
	tasacionDate: yup.string().required('El valor del mercado es requerido'),
	valueMarket: yup.string().required('El código del bien es requerido'),
	vencimientoTasacionDate: yup.string().required('La fecha de vencimiento de la tasación es requerido'),
	valorRemate: yup.string().required('El valor de remate es requerido'),
	tipoCambio: yup.string().optional(),
	partidaRegistral: yup.string().required('La partida registral es requerida'),
	notaria: yup.string().optional(),
});

export type TasacionSchemaaType = yup.InferType<typeof tasacionSchema>;