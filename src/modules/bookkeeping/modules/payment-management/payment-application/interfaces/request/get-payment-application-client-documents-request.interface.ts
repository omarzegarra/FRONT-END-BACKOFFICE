export interface GetPaymentApplicationClientDocumentsRequest {
	codigoCliente: number;
	codigoFideicomiso: number;
	codigoMoneda?: number;
	nombreCliente: string;
	nombreFideicomiso: string;
	libreria: string;
	agenteRetencion: boolean;
}