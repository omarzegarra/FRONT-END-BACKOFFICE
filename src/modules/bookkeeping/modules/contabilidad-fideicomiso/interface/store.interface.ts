import { AccountingFideicomisoSchema } from "../schema/accounting-fideicomiso.schema";

export interface Actions {
    setUrlParams: (data: Partial<State["urlParams"]>) => void;
    setBodyRequest: (data: Partial<State["bodyRequest"]>) => void;
    resetState: () => void;
}

export interface State {
    urlParams: {
        page: number;
        size: number;
    };
    bodyRequest: AccountingFideicomisoSchema;
}