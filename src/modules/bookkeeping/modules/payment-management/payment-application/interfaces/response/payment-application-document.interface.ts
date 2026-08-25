export interface PaymentApplicationDocument {
	tipoDocumento: string;
	numeroDocumento: string;
	fechaEmision: string;
	importeFactura: number;
	importeActual: number;
	saldoPendiente: number;
	concepto: string;
	referenciaDocumento: number;
	codigoMoneda: number;
	moneda: string;
	estadoDocumento: string;
}