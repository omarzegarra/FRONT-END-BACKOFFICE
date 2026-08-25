import { RiskReportListData, RiskReportListDataFormat } from "../interfaces/risk-report.interface";

export const formatRiskReportAdaptar = (data: RiskReportListData): RiskReportListDataFormat => {
	return {
		totalPages: data.totalPaginas,
		currentPage: data.paginaActual,
		totalRecords: data.totalRegistros,
		results: data.resultados.map(item => ({
			crId: item.crId,
			documentNumber: item.documentoNumero,
			documentType: item.documentoTipo,
			businessName: item.razonSocial,
			riskRating: item.scoringRiskRating,
			sbsScore: item.puntajeSbs,
			corilPayments: item.pagosCoril,
			averageTerms: item.plazosPromedio,
			totalAmount: item.montoTotal,
			unpaidAmount: item.montoImpago,
			registrationDate: item.fechaRegistro,
		})),
	};
};