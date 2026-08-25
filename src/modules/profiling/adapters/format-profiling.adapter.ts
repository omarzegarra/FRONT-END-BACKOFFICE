import { IProfiling, IProfilingFormat } from "../interfaces/profiling.interface";

export const formatProfilingAdapter = (data: IProfiling[]): IProfilingFormat[] => {
	return data.map((item) => ({
		companyCode: item.codemp,
		username: item.usuario,
		companyName: item.nombreempresa,
		endDate: item.fechafin,
		percentage: item.porcentaje,
		percentageValue: item.porcentajeValue,
		processId: item.idprocess,
		startDate: item.fechainicio,
		status: item.estado
	}));
};