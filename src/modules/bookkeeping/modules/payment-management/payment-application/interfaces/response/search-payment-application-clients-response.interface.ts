import { PaymentApplicationClient } from "./payment-application-client.interface";

export interface SearchPaymentApplicationClientsResponse {
	content: PaymentApplicationClient[];
	page: number;
	size: number;
	totalElements: number;
	totalPages: number;
	first: boolean;
	last: boolean;
}