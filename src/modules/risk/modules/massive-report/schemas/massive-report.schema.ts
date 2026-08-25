import * as yup from 'yup';

export const massiveReportSchema = yup.object().shape({
	date: yup
		.string()
		.transform((value: string) => {
			const [year, month, day] = value.split('-');
			if (!year || !month || !day) return value;
			return `${day.padStart(2, '0')}-${month.padStart(2, '0')}-${year}`;
		})
		.required("La fecha es obligatoria"),
});

export type MassiveReportSchema = yup.InferType<typeof massiveReportSchema>;