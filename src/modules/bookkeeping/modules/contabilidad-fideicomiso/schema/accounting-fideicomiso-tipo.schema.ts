import * as yup from 'yup';

export const accountingFideicomisoTipoSchema = yup.object({
	value: yup
		.string()
		.optional(),

});

export type AccountingFideicomisoTipoSchema = yup.InferType<typeof accountingFideicomisoTipoSchema>;