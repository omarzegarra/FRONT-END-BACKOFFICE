import { IBookRequest } from "../interfaces/request/book.request.interface";
import { BookSchema } from "../schemas/book.schema";

export const formatBookAdapter = (data: BookSchema): IBookRequest => {
	const [year] = data.year.split('-').map(Number);
	const [, month] = data.month.split('-').map(Number);

	return {
		librerias: data.company,
		mes: month,
		anio: year,
	};
};