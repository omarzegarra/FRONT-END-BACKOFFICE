import { ExportPurchaseRequest } from "modules/accounting/interfaces/request/purcharse.request.interface";
import { PurchaseSchema } from "../schema/purchase.schema";

export const formatExportPurchaseAdapter = (data: PurchaseSchema): ExportPurchaseRequest => {
	const [year] = data.year.split('-').map(Number);
	const monthValue = data.month ? data.month.split('-').map(Number)[1] : null;

	return {
		anio: year ? year.toString() : "",
		mes: monthValue ? monthValue.toString().padStart(2, '0') : "",
		codemp: (data.company || []).map(id => id.toString()),
		periodicidad: data.periodicity
	};
};
export const formatExportPurchaseReqAdapter = (data: ExportPurchaseRequest, file: File): ExportPurchaseRequest => {
	return {
		...data,
		filename: file.name
	};
};