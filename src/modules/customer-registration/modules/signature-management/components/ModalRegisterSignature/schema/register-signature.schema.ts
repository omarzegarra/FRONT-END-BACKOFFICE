import * as yup from 'yup';

export const registerSignatureSchema = yup.object().shape({
	company: yup
		.string()
		.required('Este campo es obligatorio'),
	name: yup
		.string()
		.required('Este campo es obligatorio'),
	docType: yup
		.string()
		.required('Este campo es obligatorio'),
	docNumber: yup
		.string()
		.required('Este campo es obligatorio'),
	email: yup
		.string()
		.email('Ingrese un email valido')
		.required('Este campo es obligatorio'),
	charge: yup
		.string()
		.required('Este campo es obligatorio'),
});

export type RegisterSignatureSchema = yup.InferType<typeof registerSignatureSchema>;