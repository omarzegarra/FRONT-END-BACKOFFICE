export interface IGetLogsListRequest {
	companyCode: string,
	customerCode: string;
	params: { [key: string]: number; };
}

export interface IListLogsResponse {
	content: ILogs[],
	totalPages: number,
	totalElements: number,
	size: number,
	number: number,
}

export interface ILogs {
	codCliente: string,
	codigoEmpresa: string,
	hora: string,
	dia: string,
	mes: string,
	anio: string,
	usuario: string,
	motivo: string,
	ipRegistro: string;
	nomUsu: string
}

export interface ILogsFormat {
	customerCode: string,
	companyCode: string,
	date: string,
	user: string,
	motive: string,
	ip: string;
	fullNameUser: string
}