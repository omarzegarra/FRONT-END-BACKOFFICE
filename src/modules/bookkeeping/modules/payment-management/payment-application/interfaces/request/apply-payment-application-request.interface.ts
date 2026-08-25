export interface ApplyPaymentApplicationDocumentRequest {
	referenciaDocumento: number;
	montoAplicado: number;
}

export interface ApplyPaymentApplicationClientRequest {
	codigoCliente: number;
	codigoFideicomiso: number;
	nombreCliente: string;
	nombreFideicomiso: string;
	libreria: string;
	agenteRetencion: boolean;
	importeAsignado: number;
	documentos: ApplyPaymentApplicationDocumentRequest[];
}

export interface ApplyPaymentApplicationRequest {
	idRegistro: number;
	numeroOperacion: string;
	fechaDeposito: string;
	codigoBanco: number;
	codigoMoneda: number;
	cuenta: string;
	importeDepositado: number;
	usuario: string;
	clientes: ApplyPaymentApplicationClientRequest[];
}