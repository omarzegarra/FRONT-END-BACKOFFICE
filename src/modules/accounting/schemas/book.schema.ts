import * as yup from "yup";

export const bookSchema = yup.object().shape({
	company: yup.array()
		.min(1, "Campo obligatorio")
		.required("Campo obligatorio"),
	year: yup.string().required("Campo obligatorio"),
	month: yup.string().required("Campo obligatorio"),
});

export type BookSchema = yup.InferType<typeof bookSchema>;