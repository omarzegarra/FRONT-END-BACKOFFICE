import * as yup from 'yup';

export const updateIsinNumberSchema = yup.object().shape({
	mnemonic: yup.string().required("El nemotécnico es obligatorio"),
	newIsin: yup.string().required("El ISIN es obligatorio").length(12, "El ISIN debe tener 12 caracteres"),
});

export type UpdateIsinNumberSchema = yup.InferType<typeof updateIsinNumberSchema>;