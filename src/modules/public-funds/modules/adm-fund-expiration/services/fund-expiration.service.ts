import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IAccountFundResponse, IAccountTypeResponse, IAvailableFundRenovResponse, IBankFundResponse, IDeleteRenovFundRequest, IFundDecAccountUpdateRequest, IFundDecisionAccountResponse, IFundExpAccountsResponse, IFundExpAdditionalConfigRequest, IFundExpCatalogResponse, IFundExpConfigFiltersRequest, IFundExpConfigResponse, IFundExpDecisionResponse, IFundExpFullConfigResponse, IFundExpInfoViewResponse, IFundExpMainConfigDto, IFundExpMethodResponse, IFundSelectOption, IMaturityFundUploadResponse, IOptionPaySaveRequest, IOptionsPaymentResponse, ISaveFundExpirationRequest, ISaveRenovationSAFRequest, IStateUpdateFundExpRequest, IUpdateAgentMethodFundExpRequest, IUpdateStatusMethodFundExpRequest, IUpdateStatusOptionConfigRequest } from "../interfaces/fund-expiration.interface";
import { IPaginationParams } from "../../administrator/interface/setup-fund.interface";
import { FundExpMainFormSchema } from "../schema/fund-expiration.schema";

export const getListFundExpirationConfig = (request: IFundExpConfigFiltersRequest, pageParams: IPaginationParams): Promise<BaseResponsePaginated<IFundExpInfoViewResponse>> => {
    let anio = ""
    let mes = ""

    if (request.mes) {
        anio = request.mes.split('-')[0];
        mes = request.mes.split('-')[1];
    } else {
        anio = request.anio ?? ''
    }

    return httpClient(`saf-vencimientos-fi/operative-fund?year=${anio}&month=${mes}&page=${pageParams.page}&size=${pageParams.size}`, {
        method: "get"
    });
}

export const getFundExpirationConfigByFund = (fundCode: Number, pageParams: IPaginationParams): Promise<BaseResponsePaginated<IFundExpConfigResponse>> => {
    
    return httpClient(`saf-vencimientos-fi/fund-process?fundCode=${fundCode}&page=${pageParams.page}&size=${pageParams.size}`, {
        method: "get"
    });
}

export const getListCatalogoVencimiento = (type: String): Promise<BaseResponse<IFundExpCatalogResponse[]>> => {
    return httpClient(`saf-vencimientos-fi/catalog?type=${type}`, {
        method: "get"
    });
}

export const getListCatalogByPrefixType = (prefixType: String): Promise<BaseResponse<IFundExpCatalogResponse[]>> => {
    return httpClient(`saf-vencimientos-fi/catalog/prefix-type/${prefixType}`, {
        method: "get"
    });
}

export const preConfigFundExpiration = (body: IFundExpMainConfigDto): Promise<BaseResponse<String>> => {
    return httpClient(`saf-vencimientos-fi/operative-fund/pre-config/${body.fundCode}`, {
        method: "post",
        body
    });
}

export const saveFundExpirationConfig = (body: ISaveFundExpirationRequest): Promise<BaseResponse<String>> => {
    return httpClient(`saf-vencimientos-fi/fund-process`, {
        method: "post",
        body
    });
}

export const updateFundExpirationConfig = (body: ISaveFundExpirationRequest): Promise<BaseResponse<String>> => {
    return httpClient(`saf-vencimientos-fi/fund-process/${body.fundProcessConfigId}`, {
        method: "put",
        body
    });
}

export const getListBanksFunds = (): Promise<BaseResponse<IBankFundResponse[]>> => {
    return httpClient(`saf-vencimientos-fi/bank`, {
        method: "get"
    });
}

export const getListAccountsFundExpiration = (pageParams: IPaginationParams): Promise<BaseResponsePaginated<IFundExpAccountsResponse>> => {
    return httpClient(`saf-vencimientos-fi/bank-account?page=${pageParams.page}&size=${pageParams.size}`, {
        method: "get"
    });
}

export const saveBankAccountFundConfig = (body: IFundExpAccountsResponse): Promise<BaseResponse<IFundExpAccountsResponse>> => {
    return httpClient(`saf-vencimientos-fi/bank-account`, {
        method: "post",
        body
    });
}

export const updateBankAccountFundConfig = (body: IFundExpAccountsResponse): Promise<BaseResponse<IFundExpAccountsResponse>> => {
    return httpClient(`saf-vencimientos-fi/bank-account/${body.id}`, {
        method: "put",
        body
    });
}

export const getBankAccountById = (banKConfigId: number): Promise<BaseResponse<IFundExpAccountsResponse>> => {
    return httpClient(`saf-vencimientos-fi/bank-account/${banKConfigId}`, {
        method: "get"
    });
}

export const updateStateFundExpiration = (body: IStateUpdateFundExpRequest): Promise<BaseResponse<String>> => {
    return httpClient(`saf-vencimientos-fi/operative-fund?stateId=${body.stateId}&fundProcessId=${body.fundProcessId}`, {
        method: "put"
    });
}

export const deleteAccountFundExp = (configId: number): Promise<BaseResponse<void>> => {
    return httpClient(`saf-vencimientos-fi/bank-account/${configId}`, {
        method: "delete"
    });
}

export const deleteAvailableRenovFund = (request: IDeleteRenovFundRequest): Promise<BaseResponse<void>> => {
    return httpClient(`saf-vencimientos-fi/fund-decision/${request.fundDecisionId}/renovation-saf/${request.renovFundConfigId}`, {
        method: "delete"
    });
}

export const getListMethodsByFundExpiration = (processConfigId: number, pageParams: IPaginationParams): Promise<BaseResponsePaginated<IFundExpMethodResponse>> => {
    return httpClient(`saf-vencimientos-fi/fund-form/${processConfigId}?page=${pageParams.page}&size=${pageParams.size}`, {
        method: "get"
    });
}

export const updateAgentsByMethodsFundExp = (request: IUpdateAgentMethodFundExpRequest): Promise<BaseResponse<void>> => {
    return httpClient(`saf-vencimientos-fi/fund-form-agent/${request.idFundForm}`, {
        method: "put",
        body: request.agentIds
    });
}

export const updateStatusMethodsFundExp = (request: IUpdateStatusMethodFundExpRequest): Promise<BaseResponse<String>> => {
    return httpClient(`saf-vencimientos-fi/fund-form/${request.fundMethodId}/status?enabled=${request.enabled}`, {
        method: "put"
    });
}

export const updateStatusOptionPayment = (request: IUpdateStatusOptionConfigRequest): Promise<BaseResponse<String>> => {
    return httpClient(`saf-vencimientos-fi/option-withdrawal/${request.optionConfigId}/status?enabled=${request.enabled}`, {
        method: "put"
    });
}

export const getNonWorkingDays = (request: Number[]): Promise<BaseResponse<string[]>> => {
    return httpClient(`saf-vencimientos-fi/operative-fund/holidays?years=${request.toString()}`, {
        method: "get"
    });
}

export const getListDecisionsByFundExpiration = (fundProcessConfigId: number, pageParams: IPaginationParams): Promise<BaseResponsePaginated<IFundExpDecisionResponse>> => {
    return httpClient(`saf-vencimientos-fi/fund-decision/${fundProcessConfigId}?page=${pageParams.page}&size=${pageParams.size}`, {
        method: "get"
    });
}

export const getListAvailableFundsRenovation = (fundDecisionConfigId: number, pageParams: IPaginationParams): Promise<BaseResponsePaginated<IAvailableFundRenovResponse>> => {
    return httpClient(`saf-vencimientos-fi/fund-decision/${fundDecisionConfigId}/renovation-saf?page=${pageParams.page}&size=${pageParams.size}`, {
        method: "get"
    });
}

export const getAvailableFunds = (): Promise<BaseResponse<IFundSelectOption[]>> => {
    return httpClient(`saf-vencimientos-fi/operative-fund/fund-available`, {
        method: "get"
    });
}

export const getAccountsByFund = (fundCode: number): Promise<BaseResponse<IAccountFundResponse[]>> => {
    return httpClient(`saf-vencimientos-fi/operative-fund/accounts/${fundCode}`, {
        method: "get"
    });
}

export const getQuoteValue = (invesmentDate: string, fundCode: number): Promise<BaseResponse<number>> => {
    return httpClient(`saf-vencimientos-fi/operative-fund/quota-value?date=${invesmentDate}&fundCode=${fundCode}`, {
        method: "get"
    });
}

export const saveRenovationSAF = (request: ISaveRenovationSAFRequest): Promise<BaseResponse<string>> => {
    return httpClient(`saf-vencimientos-fi/fund-decision/${request.fundDecisionId}/renovation-saf`, {
        method: "post",
        body: request
    });
}

export const updateRenovationSAF = (request: ISaveRenovationSAFRequest): Promise<BaseResponse<string>> => {
    return httpClient(`saf-vencimientos-fi/fund-decision/${request.fundDecisionId}/renovation-saf/${request.renovationId}`, {
        method: "put",
        body: request
    });
}

export const getFundDecisionAccById = (fundDecisionConfId: number): Promise<BaseResponse<IFundDecisionAccountResponse>> => {
    return httpClient(`saf-vencimientos-fi/fund-decision/${fundDecisionConfId}/renovation-3420`, {
        method: "get",
    });
}

export const getOptionsPaymentDecision = (fundProcessConfigId: number): Promise<BaseResponse<IOptionsPaymentResponse[]>> => {
    return httpClient(`saf-vencimientos-fi/option-withdrawal/${fundProcessConfigId}`, {
        method: "get"
    });
}

export const getListAccountsFundExpByType = (beneficiaryType: number): Promise<BaseResponse<IFundExpAccountsResponse[]>> => {

    const params = new URLSearchParams();
    if (beneficiaryType) {
        params.append("type", String(beneficiaryType));
    }

    return httpClient(`saf-vencimientos-fi/bank-account/list?${params.toString()}`, {
        method: "get"
    });
}

export const updateAccountFundDecision = (request: IFundDecAccountUpdateRequest): Promise<BaseResponse<string>> => {
    return httpClient(`saf-vencimientos-fi/fund-decision/${request.fundDecisionId}/renovation-3420`, {
        method: "put",
        body: request
    });
}

export const updateOptionPayment = (request: IOptionPaySaveRequest): Promise<BaseResponse<string>> => {
    return httpClient(`saf-vencimientos-fi/option-withdrawal/${request.optionConfigId}`, {
        method: "put",
        body: request
    });
}

export const getFundProcessConfig = (fundProcessId: string): Promise<BaseResponse<IFundExpFullConfigResponse>> => {
    return httpClient(`saf-vencimientos-fi/fund-process/${fundProcessId}`, {
        method: "get"
    });
}

export const uploadInitialNomina = (fundProcessId: string): Promise<BaseResponse<IMaturityFundUploadResponse>> => {
    return httpClient(`saf-vencimientos-fi/commercial/maturities/uploadClient/${fundProcessId}`, {
        method: "post"
    });
}

export const updateAdditionalConfigProcess = (request: IFundExpAdditionalConfigRequest): Promise<BaseResponse<String>> => {
    return httpClient(`saf-vencimientos-fi/fund-process/${request.fundProcessId}/investment`, {
        method: "put",
        body: request
    });
}

export const getAllAccountTypes = (): Promise<BaseResponse<IAccountTypeResponse[]>> => {
    return httpClient(`saf-vencimientos-fi/bank-account/types`, {
        method: "get"
    });
}