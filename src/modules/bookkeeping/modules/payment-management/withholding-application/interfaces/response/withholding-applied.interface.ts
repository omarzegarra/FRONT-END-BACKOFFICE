export interface WithholdingApplied {
	idRetencionAplicada: number;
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
	codigoFideicomiso: number;
	empresaFideicomiso: string;
	codigoMoneda: number;
	moneda: string;
	importeDocumento: number;
	saldoDocumento: number;
	importeRetencion: number;
	estadoDocumento: number;
	estadoDescripcion: string;
}