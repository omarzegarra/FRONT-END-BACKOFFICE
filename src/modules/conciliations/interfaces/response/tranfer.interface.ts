import { BaseResponse } from "@global/global.interface";

export interface TranferAccountData {
	status: boolean,
	mensaje:string,
	operacion: string | null,
	acciones: string[] | null,
	errores: string[] | null;
}

export interface TranferAccountDataFormat {
	status: boolean,
	message: string,
	operation: string | null,
	actions: string[] | null,
	errors: string[] | null;
}

export type TranferOnlyAccountResponse = BaseResponse<TranferAccountData>
export type TranferAllAccountResponse = BaseResponse<TranferAccountData[]>
