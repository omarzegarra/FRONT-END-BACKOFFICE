import { UnidentifiedBankDeposit } from "./unidentified-bank-deposit.interface";

export interface ListUnidentifiedBankDepositsResponse {
	content: UnidentifiedBankDeposit[];
	page: number;
	size: number;
	totalElements: number;
	totalPages: number;
	first: boolean;
	last: boolean;
}