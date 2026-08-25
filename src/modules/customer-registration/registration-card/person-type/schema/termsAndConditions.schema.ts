import * as yup from "yup";

export const termsAndConditionsSchema = yup.object().shape({
	policy: yup
		.boolean()
		.required("Campo requerido")
		.oneOf([true], "Debes aceptar los términos y condiciones"),
	addons: yup
		.boolean()
		.optional()
});

export type TermsAndConditionsSchema = yup.InferType<typeof termsAndConditionsSchema>;  