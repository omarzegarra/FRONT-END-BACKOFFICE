import { FormatSevenSchema } from "../schemas/format-07.schema";

export const formatGenerateSMVAdapter = (data: FormatSevenSchema) => {
	const [year] = data.year.split('-').map(Number);
	const [, month] = data.month ? data.month.split('-').map(Number) : [];

	return {
		anio: year,
		mes: month,
		periodicidad: data.periodicity
	};
};