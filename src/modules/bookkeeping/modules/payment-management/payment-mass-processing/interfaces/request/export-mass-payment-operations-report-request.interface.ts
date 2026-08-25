export interface ExportMassPaymentOperationsReportRequest {
	codEmp: number;
	fechaInicio: string;
	fechaFin: string;
	codigoBanco: string | null;
	codigoCuenta: string | null;
	tipoCarga: number;
	estado: string | null;
}