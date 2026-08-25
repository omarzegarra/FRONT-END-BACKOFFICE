export interface IBodyInvoiceListRequest {
	codEmpresa: number;
	codCarta: number;
}

export interface IBodyInvoiceUpload {
	body: FormData;
	letterCode: number;
	companyCode: number;
	userLog: string;
}