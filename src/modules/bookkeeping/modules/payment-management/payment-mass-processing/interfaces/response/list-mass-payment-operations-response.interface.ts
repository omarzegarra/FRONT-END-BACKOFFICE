import { MassPaymentOperation } from "./mass-payment-operation.interface";

export interface ListMassPaymentOperationsResponse {
	content: MassPaymentOperation[];
	page: number;
	size: number;
	totalElements: number;
	totalPages: number;
	first: boolean;
	last: boolean;
}