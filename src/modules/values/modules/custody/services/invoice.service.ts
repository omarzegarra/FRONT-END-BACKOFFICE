import httpClient from "@global/providers/HttpProvider/http.service";
import { BaseResponse } from "@global/global.interface";
import { IBodyInvoiceListRequest, IBodyInvoiceUpload } from "../interfaces/request/body-invoices-letter.interface";
import { IInvoiceListResponse } from "../interfaces/response/invoice-letter.interface";

export const invoiceUpload = ({ body, companyCode, letterCode, userLog }: IBodyInvoiceUpload): Promise<BaseResponse> => {
	return httpClient(`factura/cargaMasiva?codEmpresa=${companyCode}&codCarta=${letterCode}&usuLog=${userLog}`, {
		method: "post",
		body,
		config: {
			headers: {
				"Content-Type": "multipart/form-data",
			},
		},
	});
};

export const getInvoiceList = (body: IBodyInvoiceListRequest): Promise<IInvoiceListResponse> => {
	return httpClient("carta/listarDocumentos", {
		method: "post",
		body,
	});
};