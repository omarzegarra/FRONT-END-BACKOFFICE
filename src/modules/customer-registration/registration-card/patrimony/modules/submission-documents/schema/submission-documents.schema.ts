import * as yup from 'yup';

export const submissionDocumentsSchema = yup.object().shape({
	presentationOrders: yup
		.array()
		.of(yup.string().required())
		.min(1, 'Debe seleccionar al menos una modalidad de presentación')
		.required('La modalidad de presentación es requerida'),

	stateInversion: yup
		.array()
		.of(yup.string().required())
		.min(1, 'Debe seleccionar al menos una modalidad de comunicación')
		.required('La modalidad de comunicación es requerida')
});

export type SubmissionDocumentsSchema = yup.InferType<typeof submissionDocumentsSchema>;