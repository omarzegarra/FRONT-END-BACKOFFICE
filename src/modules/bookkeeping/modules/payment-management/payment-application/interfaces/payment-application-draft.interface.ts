import { PaymentApplicationSelectedClient } from "./request/payment-application-selected-client.interface";

export interface PaymentApplicationDraft {
	idRegistro: number;
	origen?: 'APLICACION' | 'DEVOLUCION_XDEV';
	idVuelto?: number;
	numeroOperacion: string;
	fechaDeposito: string;
	codigoBanco: number;
	codigoMoneda: number;
	cuenta: string;
	importeDepositado: number;
	moneda: string;
	banco: string;
	clientes: PaymentApplicationSelectedClient[];
}