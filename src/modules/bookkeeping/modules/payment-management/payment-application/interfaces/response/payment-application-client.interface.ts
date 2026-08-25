export interface PaymentApplicationClient {
	codigoCliente: number;
	nombreCliente: string;
	codigoFideicomiso: number;
	nombreFideicomiso: string;
	libreria: string;
	etiquetaVisible: string;
	agenteRetencion: boolean;
	totalDocumentosPendientes: number;
	saldoPendienteTotal: number;
	importeAsignado?: number;
}