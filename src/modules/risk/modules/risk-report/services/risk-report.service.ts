import httpClient from "@global/providers/HttpProvider/http.service";
import { RiskReportListRequest, RiskReportListResponse } from "../interfaces/risk-report.interface";
import { DownloadRiskReportRequest } from "../interfaces/download-risk-report.interface";

export const riskReportList = (body: RiskReportListRequest): Promise<RiskReportListResponse> => {
	return httpClient("risk/reporteRiesgo", {
		method: "post",
		body,
	});
};

export const downloadRiskReportPDFMassive = (body: DownloadRiskReportRequest): Promise<Blob> => {
	return httpClient("risk-rating/pdf-masivo", {
		method: "post",
		body,
		config: {
			responseType: "blob",
		},
	});
};