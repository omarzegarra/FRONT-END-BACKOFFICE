export interface IBodyIsinRequest {
	codEmpresa: number;
	codCarta: number;
	codValor: number;
	isin: string;
	usu: string;
}

export interface IBodyGetCommentStatusRequest {
	codEmpresa: number;
	codCarta: number;
	codValor: number;
}

export interface IBodyGetValuesByCodeLetterRequest {
	codEmpresa: number;
	codCarta: number;
	estado?: number | null;
}

export interface IBodyDeleteValueRequest {
	codEmpresa: number;
	codValor: number;
	codCarta: number;
	usuario: string;
}

export interface IParamsUploadValueRequest {
	codEmpresa: number;
	codCarta: number;
	codValor: number;
	usuLog: string;
}