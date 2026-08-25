import httpClient from "@global/providers/HttpProvider/http.service";
import { IAgentColocByFundResp, IColocAgentsResp, ICommissionResp, ICronogConfigFundResp, IF86ConfigResp, IGeneralConfigResp, IOtherConfigResp, IPaginationParams } from "../interface/setup-fund.interface";
import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";

export const getListGenConfigFund = (params: IPaginationParams, regCode: string): Promise<BaseResponsePaginated<IGeneralConfigResp>> => {
    const { page = 1, size = 5 } = params;

    return httpClient(`admin-saf/setup-fund/pageable?page=${page}&size=${size}&regCode=${regCode}`, {
        method: "get"
    });
};

export const getListCommissionsFund = (params: IPaginationParams, regCode: string): Promise<BaseResponsePaginated<ICommissionResp>> => {
    const { page = 1, size = 5 } = params;

    return httpClient(`admin-saf/fund-commissions/pageable?page=${page}&size=${size}&regCode=${regCode}`, {
        method: "get"
    });
};

export const getListOtherConfigsFund = (params: IPaginationParams, regCode: string): Promise<BaseResponsePaginated<IOtherConfigResp>> => {
    const { page = 1, size = 5 } = params;

    return httpClient(`admin-saf/other-configs-fund/pageable?page=${page}&size=${size}&regCode=${regCode}`, {
        method: "get"
    });
};

export const getCronogConfigByFund = (body: number[]): Promise<BaseResponse<ICronogConfigFundResp[]>> => {

    return httpClient(`admin-saf/other-configs-fund/cronoconfig-by-fund`, {
        method: "post",
        body
    });
};

export const getAgentColsByFund = (body: number[]): Promise<BaseResponse<IAgentColocByFundResp[]>> => {

    return httpClient(`admin-saf/other-configs-fund/agentscol-by-fund`, {
        method: "post",
        body
    });
};

export const getColocAgents = (): Promise<BaseResponse<IColocAgentsResp[]>> => {

    return httpClient(`admin-saf/other-configs-fund/agentes-colocadores`, {
        method: "get"
    });
};

export const getGenConfigByFund = (fundCode: string): Promise<BaseResponse<IGeneralConfigResp>> => {

    return httpClient(`admin-saf/setup-fund/by-fundcode/${fundCode}`, {
        method: "get"
    });
};

export const getF86ConfigByFund = (fundCode: string): Promise<BaseResponse<IF86ConfigResp>> => {

    return httpClient(`admin-saf/other-configs-fund/fund-f86/${fundCode}`, {
        method: "get"
    });
};

export const saveGeneralConfig = (body: IGeneralConfigResp): Promise<BaseResponse<IGeneralConfigResp>> => {

    return httpClient(`admin-saf/setup-fund`, {
        method: "post",
        body
    });
};

export const updateGeneralConfig = (body: IGeneralConfigResp): Promise<BaseResponse<IGeneralConfigResp>> => {

    return httpClient(`admin-saf/setup-fund/${body.id}`, {
        method: "put",
        body
    });
};

export const getCommissionConfByFund = (fundCode: string): Promise<BaseResponse<ICommissionResp>> => {

    return httpClient(`admin-saf/fund-commissions/by-fundcode/${fundCode}`, {
        method: "get"
    });
};

export const saveCommissionConfig = (body: ICommissionResp): Promise<BaseResponse<ICommissionResp>> => {

    return httpClient(`admin-saf/fund-commissions`, {
        method: "post",
        body
    });
};

export const updateCommissionConfig = (body: ICommissionResp): Promise<BaseResponse<ICommissionResp>> => {

    return httpClient(`admin-saf/fund-commissions/${body.id}`, {
        method: "put",
        body
    });
};

export const updateAgentColByFund = (body: IAgentColocByFundResp): Promise<BaseResponse<IAgentColocByFundResp>> => {

    return httpClient(`admin-saf/other-configs-fund/agentscol-by-fund/update`, {
        method: "put",
        body
    });
};

export const exportSetupInfoXls = (regCode: string): Promise<{data: Blob; headers: Record<string, string>}> => {

    return httpClient(`admin-saf/setup-fund/export-xls?regCode=${regCode}`, {
        method: "post",
        config: {
            responseType: "blob",
        },
        expectedType: "Blob",
    });
};