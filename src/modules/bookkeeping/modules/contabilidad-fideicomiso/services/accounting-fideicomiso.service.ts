import httpClient from "@global/providers/HttpProvider/http.service";
import { IAccountingFideicomisoEmpresaResponse, IAccountingFideicomisoResponse } from "../interface/accounting-fideicomiso.interface";

export const findEmp = async (): Promise<IAccountingFideicomisoEmpresaResponse> => {
    return httpClient("http://localhost:8081/backoffice-accouting-service/api/empresas/activas", {
        method: "get",
    });
};

export const getFideicomisos = (params: Record<string, number>): Promise<IAccountingFideicomisoResponse> => {
    const { page, size } = params;
    return httpClient(`http://localhost:8081/backoffice-accouting-service/api/fideicomisos?page=${page}&size=${size}`, {
        method: "get",
    });
};

export const getFideicomisosByCodemp = (params: Record<string, number>, codemp: string): Promise<IAccountingFideicomisoResponse> => {
    const { page, size} = params;
    return httpClient(`http://localhost:8081/backoffice-accouting-service/api/fideicomisos/findByCodemp?page=${page}&size=${size}&codemp=${codemp}`, {
        method: "get",
    });
};

export const generateReportExcel = (payload: {
    idlib: number;
    tipo: string;
    esfData?: {
        fecha: string;
        fechaComparacion: string;
        items: { id: string; nota: string }[];
    };
    erData?: {
        triIni: string;
        triFin: string;
        triIniC: string;
        triFinC: string;
        iniAcu: string;
        finAcu: string;
        iniAcuC: string;
        finAcuC: string;
        mensual: boolean;
        items: { id: string; nota: string }[];
    };
}): Promise<{ data: Blob; headers: any }> => {
    return httpClient(
        "http://localhost:8081/backoffice-accouting-service/api/contabilidad/closing_date/excel",
        { method: "post", body: payload, expectedType: "Blob" }
    );
};

export const generateReportPdf = (payload: {
    idlib: number;
    tipo: string;
    esfData?: {
        fecha: string;
        fechaComparacion: string;
        items: { id: string; nota: string }[];
    };
    erData?: {
        triIni: string;
        triFin: string;
        triIniC: string;
        triFinC: string;
        iniAcu: string;
        finAcu: string;
        iniAcuC: string;
        finAcuC: string;
        mensual: boolean;
        items: { id: string; nota: string }[];
    };
}): Promise<{ data: Blob; headers: any }> => {
    return httpClient(
        "http://localhost:8081/backoffice-accouting-service/api/contabilidad/closing_date/pdf",
        { method: "post", body: payload, expectedType: "Blob" }
    );
};
