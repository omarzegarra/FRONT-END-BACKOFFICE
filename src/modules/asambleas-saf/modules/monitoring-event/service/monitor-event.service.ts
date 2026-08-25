import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";
import { IAttendanceRealTimeResp, IAttendanceRTimeFiltersReq, IUpdAttendanceByRegistrantReq } from "../interface/monitor-event.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IConvocatoriaResponse } from "../../nomina-previo/interface/asistencia-prev.interface";
import { IAsambleaRegFiltersReq, IRegistrantesAsamResp } from "../../asistentes/interface/asistentes.interface";

export const exportAttendanceExcel = (convocationId: number): Promise<{ data: Blob; headers: Record<string, string> }> => {

    return httpClient(`saf-asm-monitor/monitoring/${convocationId}/report/excel`, {
        method: "get",
        config: {
            responseType: "blob",
        },
        expectedType: "Blob"
    });
};

export const getAttendanceInfo = (request: IAttendanceRTimeFiltersReq, page: number, size: number): Promise<BaseResponsePaginated<IAttendanceRealTimeResp>> => {

    const params = new URLSearchParams();

    params.append("page", page.toString());
    params.append("size", size.toString());
    params.append("idRegistrant", request.idRegistrant);

    if (request.meetingStatus !== null && request.meetingStatus !== '') {
        params.append("meetingStatus", request.meetingStatus);
    }

    return httpClient(`saf-asm-monitor/monitoring/${request.convocationId}?${params.toString()}`, {
        method: "get"
    });
};

export const updateStatusAsistant = (convocationId: number): Promise<BaseResponse<void>> => {

    return httpClient(`saf-asm-monitor/monitoring/${convocationId}/update-attendance`, {
        method: "post"
    });
};

export const updateRepresentationAsist = (body: IConvocatoriaResponse): Promise<BaseResponse<String>> => {

    return httpClient(`saf-asm-monitor/monitoring/update-representation`, {
        method: "post",
        body
    });
};

export const updateAttendanceByRegistrant = (request: IUpdAttendanceByRegistrantReq): Promise<BaseResponse<String>> => {

    return httpClient(`saf-asm-monitor/monitoring/update-attendance-status/${request.idRegistrant}?newStatus=${request.newStatus}`, {
        method: "put"
    });
};

export const getRegistrantIN = (convocatoriaId: string, fCorte: string, codFon: string): Promise<BaseResponse<IRegistrantesAsamResp[]>> => {

    return httpClient(`saf-asm-monitor/registrant/list-participants-in`, {
        method: "post",
        body: {
            idConvocation: convocatoriaId,
            fCierre: fCorte,
            codFon: codFon
        }
    });
};

export const saveInstallationReportCsv = (convocationId: number): Promise<any> => {
    return httpClient(`saf-asm-monitor/monitoring/${convocationId}/installation/report/csv/save`, {
        method: "post"
    });
};

export const downloadInstallationReportCsv = (convocationId: number): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient(`saf-asm-monitor/monitoring/${convocationId}/installation/report/csv`, {
        method: "get",
        config: {
            responseType: "blob",
        },
        expectedType: "Blob"
    });
};