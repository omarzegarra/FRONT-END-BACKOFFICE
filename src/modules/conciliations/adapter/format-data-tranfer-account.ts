import { IAccountPatrimonyData } from "../interfaces/response/patrimony.interface";
import { TranferAccountData, TranferAccountDataFormat } from "../interfaces/response/tranfer.interface";

export const formatTransferAccountData = (
	data: TranferAccountData
): TranferAccountDataFormat => {
	return {
		status: data.status,
		message: data.mensaje,
		operation: data.operacion,
		actions: data.acciones,
		errors: data.errores,
	};
};


export const formatTransferAccountsData = (
	data: TranferAccountData[]
): TranferAccountDataFormat[] => {
	return data.map(data => ({
		status: data.status,
		message: data.mensaje,
		operation: data.operacion,
		actions: data.acciones,
		errors: data.errores,
	}));
};

export const formatTranferFileNames = (data: IAccountPatrimonyData[]): string => {
	return data?.filter(item => item.file.includes('.xls'))
		.map(item => item.file)
		.join(", ");
};