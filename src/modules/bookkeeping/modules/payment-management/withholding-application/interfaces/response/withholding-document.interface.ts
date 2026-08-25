export interface WithholdingDocument {
	referenciaDocumento: number;
	codigoCliente: number;
	ruc: number;
	anioEmision: number;
	mesEmision: number;
	diaEmision: number;
	fechaEmision: string;
	tipoDocumento: string;
	tipoDocumentoDescripcion: string;
	serie: number;
	numeroDocumento: number;
	codigoMoneda: number;
	moneda: string;
	referenciaAs400: string;
	estadoDocumento: number;
	estadoDescripcion: string;
	importeDocumento: number;
	saldoDocumento: number;
	porcentajeRetencion: number;
	margenRetencion: number;
	retencionCalculada: number;
	codigoFideicomiso: number;
	empresaFideicomiso: string;
}