import { BaseResponse } from "@global/global.interface";

export type IInvoiceListResponse = BaseResponse<IInvoiceListData[]>;

export interface IInvoiceListData {
	usuReg: string;
	nomUsuReg: string;
	fechaReg: string;
	horaReg: string;
	numDoc: string;
	fileCarta: boolean;
	fileCartaUrl: string;
}

export interface IInvoiceListDataFormat {
	regDate: string,
	hasFileLetter: boolean,
	fileLetterUrl: string,
	regTime: string,
	regUserName: string,
	docNumber: string,
	regUser: string;
}
