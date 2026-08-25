import { MassPaymentBulkUploadFileResponse } from "./mass-payment-bulk-upload-file-response.interface";

export interface MassPaymentBulkUploadExecutionResponse {
	procId: string;
	estado: string;
	totalArchivos: number;
	archivosProcesados: number;
	archivosConError: number;
	totalFilas: number;
	filasValidas: number;
	filasOmitidas: number;
	filasError: number;
	mensaje: string;
	archivos: MassPaymentBulkUploadFileResponse[];
}