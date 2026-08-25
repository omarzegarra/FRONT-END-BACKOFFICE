import { BaseResponse } from "@global/global.interface";

export interface RiskReportListRequest {
	fecha: string;
	orderColumn: string;
	orderDirection: string;
	pageNumber: number;
	pageSize: number;
}

export interface RiskReportItem {
	crId: number;
	documentoNumero: string;
	documentoTipo: string;
	razonSocial: string;
	scoringRiskRating: string;
	puntajeSbs: string;
	pagosCoril: string | null;
	plazosPromedio: string | null;
	montoTotal: string;
	montoImpago: string;
	fechaRegistro: string;
}

export interface RiskReportItemFormat {
	crId: number;
	documentNumber: string;
	documentType: string;
	businessName: string;
	riskRating: string;
	sbsScore: string;
	corilPayments: string | null;
	averageTerms: string | null;
	totalAmount: string;
	unpaidAmount: string;
	registrationDate: string; 
}

export interface RiskReportListDataFormat {
	totalPages: number;
	currentPage: number;
	totalRecords: number;
	results: RiskReportItemFormat[];
}

export interface RiskReportListData {
	totalPaginas: number;
	paginaActual: number;
	totalRegistros: number;
	resultados: RiskReportItem[];
}

export type RiskReportListResponse = BaseResponse<RiskReportListData>;
