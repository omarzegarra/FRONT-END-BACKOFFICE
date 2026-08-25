export interface MassPaymentBulkUploadFileResponse {
	nombreArchivo: string;
	perfilDetectado: string;
	estado: string;
	totalFilas: number;
	filasValidas: number;
	filasOmitidas: number;
	filasError: number;
	mensajes: string[];
}