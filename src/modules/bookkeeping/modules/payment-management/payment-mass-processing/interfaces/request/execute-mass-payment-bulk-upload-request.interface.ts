export interface ExecuteMassPaymentBulkUploadRequest {
	codEmp: number;
	codigoBanco: number;
	codigoCuenta: number;
	nombreBanco?: string;
	usarPlantillaActual: boolean;
	userReg: string;
	files: File[];
}