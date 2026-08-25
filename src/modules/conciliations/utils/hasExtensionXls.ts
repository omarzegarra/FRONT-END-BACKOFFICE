import { IAccountPatrimonyData } from "../interfaces/response/patrimony.interface";

export const hasExtensionXls = (data: IAccountPatrimonyData[]): boolean => {
	return data.map(item => item.file).some(item => item.includes('.xls'));
};