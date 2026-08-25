import { PaymentApplicationSelectedClient } from "./payment-application-selected-client.interface";

export interface SavePaymentApplicationAssignmentRequest {
	idRegistro: number;
	numeroOperacion: string;
	fechaDeposito: string;
	codigoBanco: number;
	codigoMoneda: number;
	cuenta: string;
	importeDepositado: number;
	usuario: string;
	clientes: PaymentApplicationSelectedClient[];
}