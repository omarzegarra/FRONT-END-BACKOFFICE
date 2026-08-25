import { ACTIVE_TYPE_COLUMNS_DETAILS } from "../const/columns.const";
import { ITypePatrimonies } from "../interface/type-patrimonies.interface";

export const formatDetailActiveTypeAdapter = (asset: ITypePatrimonies) => {
	if (!asset) return [];

	return ACTIVE_TYPE_COLUMNS_DETAILS.map((column) => {
		return {
			label: column.label,
			value: asset[column.key] ?? '-',
		};
	});
};