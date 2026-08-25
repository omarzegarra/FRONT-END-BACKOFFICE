import { ISelectOptionGlobal } from "@global/interface/select.interface";

export interface IAccountCategoriesResponse {
	id: number;
	code: string;
	name: string;
	typeMovementId: number;
	typeMovementName: string;
}

export interface IAccountCategories {
	id: number;
	code: string;
	name: string;
	typeMovementId: number;
	typeMovementName: string;
}

export interface IAccountCategoriesFormat {
	debe: ISelectOptionGlobal[];
	haber: ISelectOptionGlobal[];
}