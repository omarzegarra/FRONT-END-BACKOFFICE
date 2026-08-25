import { PaymentApplicationClient } from "./payment-application-client.interface";

export interface GetPaymentApplicationAssignmentResponse {
	tieneAsignacion: boolean;
	clientes: PaymentApplicationClient[];
}