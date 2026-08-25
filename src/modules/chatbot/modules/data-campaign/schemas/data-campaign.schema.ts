import * as yup from "yup";

export const dataCampaignSchema = yup.object().shape({
	title: yup.string().required('Title is required'),
	content: yup.string().required('Content is required'),
	email: yup.boolean().required(),
	phone: yup.boolean().required()
});

export type DataCampaignSchema = yup.InferType<typeof dataCampaignSchema>;