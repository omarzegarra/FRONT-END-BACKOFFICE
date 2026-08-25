import httpClient from "@global/providers/HttpProvider/http.service";
import { GenerateReportProfilingRequest, ICompanyProfiling, IGenerateCompanyProfilingRequest, IProfiling } from "../interfaces/profiling.interface";

export const generateReportMasiveProfiling = ({ userCode, processId, report }: GenerateReportProfilingRequest) => {
	return httpClient(`/perfilamiento-masivo-corp/reporte?codusu=${userCode}&reporte=${report}&idProcess=${processId}`, {
		method: "get",
		config: {
			responseType: "blob",
		},
	});
};

export const generateCompanyProfiling = (body: IGenerateCompanyProfilingRequest) => {
	return httpClient(`/perfilamiento-masivo-corp`, {
		method: "post",
		body,
	});
};

export const getListCompaniesProfiling = (): Promise<ICompanyProfiling[]> => {
	return httpClient("/perfilamiento-masivo-corp/empresas", {
		method: "get",
	});
};

export const getListProcessProfiling = (): Promise<IProfiling[]> => {
	return httpClient(`/perfilamiento-masivo-corp/procesos`, {
		method: "get",
	});
};