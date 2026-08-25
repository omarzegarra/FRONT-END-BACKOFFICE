import * as yup from "yup";

export const formatSevenSchema = yup.object().shape({
	periodicity: yup.string().min(1, "Campo obligatorio"),
	year: yup.string().required("Campo obligatorio"),
	month: yup
		.string()
		.when('periodicity', {
			is: (periodicity: string) => periodicity === 'TRIMESTRAL' || !periodicity,
			then: (schema) => schema.required("Campo obligatorio"),
			otherwise: (schema) => schema.notRequired(),
		}),
});

export type FormatSevenSchema = yup.InferType<typeof formatSevenSchema>;	