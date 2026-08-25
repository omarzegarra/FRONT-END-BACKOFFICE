import * as yup from "yup";

export const customerManageSchema = yup.object().shape({
	documentNumber: yup.string().optional(),
	clientName: yup.string().optional(),
	clientCode: yup.string().optional(),
	state: yup.string().optional(),
});

export type CustomerManageSchema = yup.InferType<typeof customerManageSchema>;
