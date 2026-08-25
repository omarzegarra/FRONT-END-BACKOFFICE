import { PaymentApplicationDocument } from "./payment-application-document.interface";

export interface PaymentApplicationClientDocuments {
	codigoCliente: number;
	nombreCliente: string;
	codigoFideicomiso: number;
	nombreFideicomiso: string;
	libreria: string;
	agenteRetencion: boolean;
	importeAsignado: number;
	totalDocumentosPendientes: number;
	saldoPendienteTotal: number;
	documentos: PaymentApplicationDocument[];
}