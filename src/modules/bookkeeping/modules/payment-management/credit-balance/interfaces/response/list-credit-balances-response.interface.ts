import { CreditBalance } from "./credit-balance.interface";

export interface ListCreditBalancesResponse {
        content: CreditBalance[];
        page: number;
        size: number;
        totalElements: number;
        totalPages: number;
        first: boolean;
        last: boolean;
}
