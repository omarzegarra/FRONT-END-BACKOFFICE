import * as yup from 'yup';

export const signatureManagementSchema = yup.object().shape({
	company: yup.string().required('Campo requerido'),
});

export type SignatureManagementSchema = yup.InferType<typeof signatureManagementSchema>;