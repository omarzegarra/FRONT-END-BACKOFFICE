import * as yup from 'yup';

export const accountingEntriesSchema = yup.object({
	company: yup
		.string()
		.optional(),
	dateFrom: yup
		.string()
		.optional(),
	dateTo: yup
		.string()
		.optional(),
});

export type AccountingEntriesSchema = yup.InferType<typeof accountingEntriesSchema>;