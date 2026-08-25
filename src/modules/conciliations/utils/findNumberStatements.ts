import { TranferAccountDataFormat } from "../interfaces/response/tranfer.interface";

export const findNumberStatements = (data: TranferAccountDataFormat | TranferAccountDataFormat[]) => {
	if (Array.isArray(data)) {
		return {
			success: data.filter(item => item.status).length,
			errors: data.filter(item => !item.status).length
		};
	}

	return null;
};