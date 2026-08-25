import { ExportSalesRequest } from "modules/accounting/interfaces/request/sales.request.interface";
import { SalesSchema } from "../schemas/sales.schema";

export const formatExportSalesAdapter = (data: SalesSchema): ExportSalesRequest => {
	const [year] = data.year.split('-').map(Number);
	const [, month] = data.month.split('-').map(Number);

	return {
		anio: year,
		mes: month,
		librerias: data.company,
		tipoVenta: data.salesType
	};
};

export const formatExportSalesSendAdapter = (data: ExportSalesRequest, file: File): Record<string, string> => {
	return {
		anio: data.anio.toString(),
		mes: data.mes.toString(),
		filename: file.name
	};
};