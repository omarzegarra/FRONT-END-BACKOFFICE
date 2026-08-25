import { PaymentApplicationSelectedClient } from "./payment-application-selected-client.interface";

export interface PreviewPaymentApplicationDocumentsRequest {
	idRegistro: number;
	clientes: PaymentApplicationSelectedClient[];
}