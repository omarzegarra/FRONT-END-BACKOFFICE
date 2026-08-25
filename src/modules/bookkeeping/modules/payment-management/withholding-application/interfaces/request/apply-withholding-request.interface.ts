export interface ApplyWithholdingDocumentRequest {
	referenciaDocumento: number;
	importeRetencion: number;
}

export interface ApplyWithholdingRequest {
	codigoCliente: number | null;
	ruc: number | null;
	codigoFideicomiso: number;
	usuario: string;
	fechaComprobanteRetencion: string;
	numeroComprobanteRetencion: string;
	documentos: ApplyWithholdingDocumentRequest[];
}