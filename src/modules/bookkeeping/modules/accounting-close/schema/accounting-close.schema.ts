import * as yup from 'yup';

export const accountingCloseSchema = yup.object({
	company: yup
		.string()
		.optional(),
	date: yup
		.string()
		.required('El período es obligatorio'),
	calculation: yup
		.string()
		.optional(),
});

export type AccountingCloseSchema = yup.InferType<typeof accountingCloseSchema>;