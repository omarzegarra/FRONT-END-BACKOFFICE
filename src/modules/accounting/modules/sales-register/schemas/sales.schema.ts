import * as yup from "yup";

export const salesSchema = yup.object().shape({
	salesType: yup.string().min(1, "Campo obligatorio"),
	company: yup.array()
		.min(1, "Campo obligatorio")
		.required("Campo obligatorio"),
	year: yup.string().required("Campo obligatorio"),
	month: yup.string().required("Campo obligatorio"),
});

export type SalesSchema = yup.InferType<typeof salesSchema>;