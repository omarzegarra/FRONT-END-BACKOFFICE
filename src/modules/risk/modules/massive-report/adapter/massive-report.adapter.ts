import { MassiveReportData, MassiveReportDataFormat } from "../interfaces/massive-report.interface";

export const formatMassiveReportAdaptar = (data: MassiveReportData): MassiveReportDataFormat => {
	return {
		totalPages: data.totalPaginas,
		currentPage: data.paginaActual,
		totalRecords: data.totalRegistros,
		results: data.resultados.map(result => ({
			id: result.id,
			alias: result.alias,
			user: result.usuario,
			totalRecords: result.totalRegistros,
			completedRecords: result.registrosCompletados,
			statusId: result.estadoId,
			statusName: result.estadoNombre,
			evaluationDate: result.fechaEvaluacion,
		})),
	};
};