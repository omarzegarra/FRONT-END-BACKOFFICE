import * as yup from 'yup';

export const preEvaluationSchema = yup.object().shape({
	ruc: yup
		.string()
		.required('El RUC es requerido'),

	socialReason: yup
		.string()
		.required('La razón social es requerida'),

	dateRequest: yup
		.date()
		.required('La fecha de solicitud es requerida'),

	requestedLine: yup
		.number()
		.required('La línea solicitada es requerida'),

	exchangeRate: yup
		.number()
		.required('El tipo de cambio es requerido'),

	company: yup
		.string()
		.required('La empresa es requerida'),
});

export type PreEvaluationSchema = yup.InferType<typeof preEvaluationSchema>;