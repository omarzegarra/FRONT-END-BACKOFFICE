export interface ListMassPaymentOperationsRequest {
	codEmp: number;
	fechaInicio: string;
	fechaFin: string;
	codigoBanco: string | null;
	codigoCuenta: string | null;
	tipoCarga: number;
	estado: string | null;
	page: number;
	size: number;
}