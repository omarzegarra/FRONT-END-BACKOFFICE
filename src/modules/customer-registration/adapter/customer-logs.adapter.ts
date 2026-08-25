import { ILogs, ILogsFormat } from "../interface/get-logs-list.interface";

export const formatCustomerLogs = (data: ILogs[]): ILogsFormat[] => {
	return data.map((item) => {

		const horaNormalizada = item.hora.padStart(6, '0');
		const hours = horaNormalizada.slice(0, 2);   
		const minutes = horaNormalizada.slice(2, 4);
		const seconds = horaNormalizada.slice(4, 6);

		return {
			companyCode: item.codigoEmpresa,
			customerCode: item.codCliente,
			date: `${item.dia}/${item.mes}/${item.anio} | ${hours}:${minutes}:${seconds}`,
			ip: item.ipRegistro,
			motive: item.motivo,
			user: item.usuario,
			fullNameUser: item.nomUsu
		};
	});
};