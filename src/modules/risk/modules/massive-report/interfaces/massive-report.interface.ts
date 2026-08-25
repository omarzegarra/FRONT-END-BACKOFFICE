import { BaseResponse } from "@global/global.interface";

export interface MassiveReportRequest {
	fecha: string,
	pageSize: number,
	pageNumber: number;
}

export interface MassiveReportData {
	totalPaginas: number;
	paginaActual: number;
	totalRegistros: number;
	resultados: MassiveReportResult[];
}

export interface MassiveReportResult {
	id: number;
	alias: string;
	usuario: string;
	totalRegistros: string;
	registrosCompletados: string;
	estadoId: number;
	estadoNombre: string;
	fechaEvaluacion: string;
}

export interface MassiveReportDataFormat {
	totalPages: number;
	currentPage: number;
	totalRecords: number;
	results: MassiveReportResultFormat[];
}

export interface MassiveReportResultFormat {
	id: number;
	alias: string;
	user: string;
	totalRecords: string;
	completedRecords: string;
	statusId: number;
	statusName: string;
	evaluationDate: string;
}

export type MassiveReportResponse = BaseResponse<MassiveReportData>;