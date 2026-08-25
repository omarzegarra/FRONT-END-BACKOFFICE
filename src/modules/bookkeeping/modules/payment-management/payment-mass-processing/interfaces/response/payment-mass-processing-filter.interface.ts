export interface FideicomisoFilterResponse {
	codigoEmpresa: number;
	codigoSubgrupo: string | null;
	nombreEmpresa: string | null;
	libreria: string | null;
	descripcion: string;
}

export interface BancoFilterResponse {
	codigo: number;
	nombre: string;
	descripcion: string;
}

export interface CuentaBancariaFilterResponse {
	codigo: number;
	numeroCuenta: string;
	estado: string | null;
	codigoMoneda: number | null;
	codigoOrigen: number | null;
	descripcion: string;
}