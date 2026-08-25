import { BaseResponse } from "@global/global.interface";

export interface ITypesAccountJuricalData {
	codigo: string;
	descripcion: string;
}

export type ITypesAccountJuricalResponse = BaseResponse<ITypesAccountJuricalData[]>;