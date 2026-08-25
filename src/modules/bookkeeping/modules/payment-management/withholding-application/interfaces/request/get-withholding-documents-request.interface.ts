export interface GetWithholdingDocumentsRequest {
	codigoCliente?: number | null;
	nombreCliente?: string | null;
	numeroDocumento?: string | null;
	page: number;
	size: number;
}