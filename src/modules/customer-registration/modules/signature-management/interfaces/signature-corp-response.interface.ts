import { BaseResponse } from "@global/global.interface";

export interface ISignatoryCorpBase {
	idFirmante: string;
	codigoEmpresa: string;
	cargo: string;
	nombre: string;
	tipoDoc: string;
	nroDoc: string;
	email: string;
	estado: string;
	descTipoDoc: string
}

export interface ISignatoryCorpDataResponse {
	content: ISignatoryCorpBase[],
	pageable: {
		pageNumber: number,
		pageSize: number,
		sort: any[],
		offset: number,
		paged: boolean,
		unpaged: boolean;
	},
	totalPages: number,
	totalElements: number,
	last: boolean,
	size: number,
	number: number,
	sort: any[],
	numberOfElements: number,
	first: boolean,
	empty: boolean;
}

export type ISignatoryCorpResponse = BaseResponse<ISignatoryCorpDataResponse>;

export interface ISignatoryCorpFormat {
	idSigner: string;
	companyCode: string;
	charge: string;
	name: string;
	docType: string;
	descDocType: string;
	docNumber: string;
	email: string;
	status: string;
}