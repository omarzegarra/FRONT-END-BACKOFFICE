export interface WithholdingClient {
	codigoCliente: number;
	nombreCliente: string;
	ruc: number;
	codigoFideicomiso: number;
	nombreFideicomiso: string;
	libreria: string;
	etiquetaVisible: string;
	totalDocumentosPendientes: number;
	saldoPendienteTotal: number;
	retencionPendienteTotal: number;
}