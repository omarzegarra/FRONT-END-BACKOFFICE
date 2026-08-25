import { IInvoiceListData, IInvoiceListDataFormat } from "../interfaces/response/invoice-letter.interface";

export const formatAdapterBodyInvoiceList = (data: IInvoiceListData[]): IInvoiceListDataFormat[] =>
	data.map(item => ({
		regDate: item.fechaReg,
		hasFileLetter: item.fileCarta,
		fileLetterUrl: item.fileCartaUrl,
		regTime: item.horaReg,
		regUserName: item.nomUsuReg,
		docNumber: item.numDoc,
		regUser: item.usuReg
	}));