import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IResultConciliation, ISummaryConciliation } from "../interfaces/conciliation-cavali.interface";

export const listDetailedResultConciliation = (params: Record<string, number>, filterDiff: string): Promise<BaseResponsePaginated<IResultConciliation>> => {
    const { page = 1, size = 5 } = params;

    return httpClient(`/saf-conciliaciones/listar-resultados-conciliacion?page=${page}&size=${size}&diff=${filterDiff}`, {
        method: "get",
    });
};

export const listSummaryResultConciliation = (params: Record<string, number>, filterDiff: string): Promise<BaseResponsePaginated<ISummaryConciliation>> => {
    const { page = 1, size = 5 } = params;

    return httpClient(`/saf-conciliaciones/listar-resumen-conciliacion?page=${page}&size=${size}&diff=${filterDiff}`, {
        method: "get",
    });
};

export const conciliarCavali = async (): Promise<BaseResponse> => {
    return httpClient("/saf-conciliaciones/conciliar", {
        method: "get",
    });
};

export const downloadExcelResult = (): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient("/saf-conciliaciones/download-xls", 
        {
            method: "get",
            config: {
                responseType: "blob",
            },
            expectedType: "Blob",
        }
    );
};