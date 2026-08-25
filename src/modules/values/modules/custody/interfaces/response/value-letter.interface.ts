import { BaseResponse } from "@global/global.interface";
import { ValuesCustody } from "../../../../interfaces/response/custody-letter.interface";

export type ICommentStatusResponse = BaseResponse<ICommentStatusData>;

export interface ICommentStatusData {
	codCarta: string;
	codCliente: string;
	nomCliente: string;
	codValor: string;
	codEstado: string;
	descEstado: string;
	usuReg: string;
	nomUsuReg: string;
	fecReg: string;
	horReg: string;
	cantComentarios: string;
	comentarios: ICommentData[];
}

export interface ICommentStatusFormatData {
	letterCode: string;
	clientCode: string;
	clientName: string;
	valueCode: string;
	statusCode: string;
	statusDescription: string;
	regUser: string;
	regUserName: string;
	regDate: string;
	regTime: string;
	commentCount: string;
	comments: ICommentFormatData[];
}

export interface ICommentData {
	codCarta: string;
	codValor: string;
	usuReg: string;
	nomUsuReg: string;
	fechaReg: string;
	horaReg: string;
	textoComentario: string;
}

export interface ICommentFormatData {
	letterCode: string;
	valueCode: string;
	regUser: string;
	regUserName: string;
	regDate: string;
	regTime: string;
	commentText: string;
}

interface PageableValues {
	pageNumber: number;
	pageSize: number;
	sort: SortValues[];
	offset: number;
	paged: boolean;
	unpaged: boolean;
}

interface SortValues {
	direction: 'ASC' | 'DESC';
	property: string;
	ignoreCase: boolean;
	nullHandling: 'NATIVE' | 'NON_NULL' | 'NULLS_FIRST' | 'NULLS_LAST';
	ascending: boolean;
	descending: boolean;
}

interface GetValuesByCodeLetterData {
	content: ValuesCustody[];
	pageable: PageableValues;
	totalPages: number;
	totalElements: number;
	last: boolean;
	size: number;
	number: number;
	sort: SortValues[];
	numberOfElements: number;
	first: boolean;
	empty: boolean;
}

export type IGetValuesByCodeLetterResponse = BaseResponse<GetValuesByCodeLetterData>;

