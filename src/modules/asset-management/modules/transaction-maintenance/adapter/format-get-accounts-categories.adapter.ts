import { ISelectOptionGlobal } from "@global/interface/select.interface";
import { IAccountCategoriesFormat, IAccountCategoriesResponse } from "../interface/account-categories.interface";


export const formatGetAccountsCategoriesSelect = (
	data: IAccountCategoriesResponse[]
): ISelectOptionGlobal[] => {
	return data.map((item) => ({
		value: `${item.typeMovementId}-${item.typeMovementName.trimEnd()}-${item.id}`,
		label: item.name
	}));
};

export const formatGetAccountsCategoriesAdapter = (data: IAccountCategoriesResponse[]): IAccountCategoriesFormat => {
	const debe = data.
		filter((item) => item.typeMovementName.trimEnd() === "DEBE");
	const haber = data.
		filter((item) => item.typeMovementName.trimEnd() === "HABER");

	return {
		debe: formatGetAccountsCategoriesSelect(debe),
		haber: formatGetAccountsCategoriesSelect(haber),
	};
};

