import * as yup from "yup";

export const refrendoMasiveSchema = yup.object().shape({
	filterBy: yup.string().optional(),
	client: yup.string().optional(),
	dateFrom: yup.string().optional(),
	dateTo: yup.string().optional(),
	showOnlyUnsigned: yup.boolean().default(false)
});

export type RefrendoMasiveSchema = yup.InferType<typeof refrendoMasiveSchema>;