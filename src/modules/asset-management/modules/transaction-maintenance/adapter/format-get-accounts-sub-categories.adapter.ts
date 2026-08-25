import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { IAccountSubCategoriesResponse } from "../interface/account-sub-categories.interface";


export const formatGetAccountsSubCategoriesSelect = (
	data: IAccountSubCategoriesResponse[]
): ISelectOptionGlobal[] => {
	return data.map((item) => ({
		value: String(item.id),
		label: item.name
	}));
};

