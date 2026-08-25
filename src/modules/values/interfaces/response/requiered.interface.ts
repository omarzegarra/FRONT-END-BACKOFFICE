import { BaseResponse } from "@global/global.interface";

export type IGetRequiredResponse = BaseResponse<IGetRequiredResponseData[]>;

export interface IGetRequiredResponseData {
	codObligado: number;
	obligado: string;
}
