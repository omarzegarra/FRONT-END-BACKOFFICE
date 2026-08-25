import * as yup from 'yup';

export const accountingFideicomisoSchema = yup.object({
	company: yup
		.string()

});

export type AccountingFideicomisoSchema = yup.InferType<typeof accountingFideicomisoSchema>;