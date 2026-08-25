import * as yup from "yup";

export const massiveEvaluationSchema = yup.object().shape({
	file: yup
		.mixed<File | Blob>()
		.required("El archivo es obligatorio")
		.test('is-file', 'Debe ser un archivo válido', (value) => {
			return value instanceof File || value instanceof Blob;
		}),
	date: yup.string().required("La fecha es obligatoria"),
});

export type MassiveEvaluationSchema = yup.InferType<typeof massiveEvaluationSchema>;