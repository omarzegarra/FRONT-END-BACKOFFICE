export interface IBodyRegisterNewValueRequest {
	codCarta: number;
	codEmpresa: number;
	nemonico: string;
	tipoAplicacion: string;
	numDocumento: string;
	importe: number;
	codObligado: number;
	fecEmision: string;
	fecVencimiento: string;
	usuario: string;
}

export interface IBodyUpdateValueRequest extends IBodyRegisterNewValueRequest {
	codValor: number
}

export type IBodyRegisterNewValueMapper = Omit<IBodyRegisterNewValueRequest, "usuario" | "codEmpresa" | "codCarta">;