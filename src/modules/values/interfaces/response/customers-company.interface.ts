import { BaseResponse } from "@global/global.interface";

export type ICustomerByCompanyResponse = BaseResponse<ICustomerByCompany[]>;

export interface ICustomerByCompany {
	codCliente: number;
	nombreCliente: string;
	libreria: string;
	tpcl01: number;
	cuen01: string;
}
