export interface ListUnidentifiedBankDepositsRequest {
	codEmp: number;
	fechaInicio: string;
	fechaFin: string;
	numeroOperacion: string;
	banco: number | null;
	moneda: number | null;
	cuenta: string;
	cliente: string;
	estado: string;
	page: number;
	size: number;
}