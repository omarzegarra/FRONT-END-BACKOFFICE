export interface IBodyDeleteLetterDocumentRequest {
	codEmpresa: number;
	codCartaDoc: string;
}

export interface IBodyLetterListRequest {
	codEmpresa: number;
	codCarta: string;
}
export interface IBodyLetterUpload {
	body: FormData;
	companyCode: number;
	letterCode: number;
	user: string;
}

export interface IBodyDeleteLetterRequest {
	codEmpresa: number;
	codCarta: number;
	usuario: string;
}