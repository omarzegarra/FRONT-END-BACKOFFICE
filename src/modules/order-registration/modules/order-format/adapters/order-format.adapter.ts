import { formatDateDDMMYYYY } from "@global/utils/formatDate";
import { IOrderFormatDownloadBody } from "../interfaces/order-format.inteface";
import { OrderFormatSchema } from "../schema/order-format.schema";

export const orderFormatSchemaToBody = (data: OrderFormatSchema): IOrderFormatDownloadBody => {
	return {
		tipoOperacion: data.operationType,
		codigoCliente: data.customer,
		paginaExtra: data.addPage ? "1" : "0",
		tipoFormato: data.format,
		fechaRegistro: formatDateDDMMYYYY(data.date),
	};
};