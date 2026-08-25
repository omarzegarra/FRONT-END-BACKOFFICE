export interface GenerateReportProfilingRequest {
	userCode: number;
	report: string;
	processId: number;
}

export interface IGenerateCompanyProfilingRequest {
	codemp: number;
	usuario: number;
}

export interface IProfiling {
	codemp: number;
	usuario: string;
	estado: string;
	idprocess: number;
	nombreempresa: string;
	porcentajeValue: number;
	porcentaje: string;
	fechainicio: string;
	fechafin: string;
}

export interface IProfilingFormat {
	companyCode: number;
	username: string;
	status: string;
	processId: number;
	companyName: string;
	percentageValue: number;
	percentage: string;
	startDate: string;
	endDate: string;
}

export interface ICompanyProfiling {
	codemp: number;
	nomemp: string;
}