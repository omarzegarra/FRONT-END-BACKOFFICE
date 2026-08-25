import * as yup from "yup";

export const profilingSchema = yup.object().shape({
	company: yup.string().required("Campo obligatorio"),
});

export type ProfilingSchema = yup.InferType<typeof profilingSchema>;