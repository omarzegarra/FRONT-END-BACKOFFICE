
export interface GenerateCompareSIRE {
	tipo: string;
	librerias?: string[];
	codemp?: string[];
	anio: number | string;
	mes: number | string;
	codusu: string;
}

export interface CompareSIREResponse {
	status: 'SUCCESS' | 'FAILURE';
	message: string;
	data: null;
}