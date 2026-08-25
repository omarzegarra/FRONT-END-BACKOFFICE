import * as yup from "yup";

export const dataRecipientsSchema = yup.object().shape({
	phoneNumber: yup.string()
		.required('El celular es requerido'),
	clientName: yup.string()
		.required('El nombre del cliente es requerido'),
	documentType: yup.string()
		.required('El tipo de documento es requerido'),
	documentNumber: yup.string()
		.required('El número de documento es requerido')
});

export type DataRecipientsSchema = yup.InferType<typeof dataRecipientsSchema>;