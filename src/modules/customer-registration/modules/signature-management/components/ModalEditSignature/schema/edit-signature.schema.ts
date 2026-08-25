import * as yup from 'yup';

export const editSignatureSchema = yup.object().shape({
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

export type EditSignatureSchema = yup.InferType<typeof editSignatureSchema>;