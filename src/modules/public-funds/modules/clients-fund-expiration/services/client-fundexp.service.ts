import { BaseResponse, BaseResponsePaginated } from "@global/global.interface";
import httpClient from "@global/providers/HttpProvider/http.service";
import { IAccountBankResponse, IAccountPrometheoResponse, IAvailableQuotesResponse, ICapitalClientResponse, IClientAccountInfoResponse, IClientDecisionResponse, IClientFundExpFiltersRequest, IClientFundExpirationResponse, IClientQuotesRequest, IContractRequest, IContractResponse, IContractStateRequest, IExpirationStateRequest, IGenerateScheduleRequest, IGenScheduleRenovationSafRequest, IGetDepositsRequest, IOptionFiltersResponse, IParamFiltersRequest, IRegisterOperationRequest, IValidateAccountRequest, IVoucherRequest, IVoucherResponse, IVoucherSaveResponse } from "../interfaces/client-fundexp.interface";
import { IPaginationParams } from "../../administrator/interface/setup-fund.interface";
import { IAccountTypeResponse, IAvailableFundRenovResponse, IFundExpMethodResponse, IOptionsCommercialResponse } from "../../adm-fund-expiration/interfaces/fund-expiration.interface";

export const getListOptionsFilters = (request: IParamFiltersRequest): Promise<BaseResponse<IOptionFiltersResponse[]>> => {
    const queryString = new URLSearchParams()
    queryString.append("kind", request.kind)

    if (request.idDistributor) queryString.append("idDistributor", request.idDistributor)
    if (request.username) queryString.append("username", request.username)
    if (request.idOfficer) queryString.append("idOfficer", request.idOfficer)

    return httpClient(`saf-vencimientos-fi/commercial/maturities/inbox-filters?${queryString}`, {
        method: "get"
    });
}

export const getListClientFundExpiration = (request: IClientFundExpFiltersRequest, pagParams: IPaginationParams): Promise<BaseResponsePaginated<IClientFundExpirationResponse>> => {

    const urlParams = new URLSearchParams();
    urlParams.append("page", String(pagParams.page))
    urlParams.append("size", String(pagParams.size))

    return httpClient(`saf-vencimientos-fi/commercial/maturities?${urlParams}`, {
        method: "post",
        body: request
    });
}

export const getFundFormsByDecisionComercial = (fundDecisionId: number, username: string): Promise<BaseResponse<IFundExpMethodResponse[]>> => {

    return httpClient(`saf-vencimientos-fi/commercial/forms/${fundDecisionId}?username=${username}`, {
        method: "get"
    });
}

export const getOptionsByProcess = (fundProcessId: number, username: string, optionType: string): Promise<BaseResponse<IOptionsCommercialResponse[]>> => {

    return httpClient(`saf-vencimientos-fi/commercial/options/${fundProcessId}?username=${username}&type=${optionType}`, {
        method: "get"
    });
}

export const isUserSaf = (user: string): Promise<BaseResponse<Boolean>> => {
    return httpClient(`saf-vencimientos-fi/commercial/users/is-saf?username=${user}`, {
        method: "get"
    });
}

export const exportFundExpClients = (body: IClientFundExpFiltersRequest): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient(`saf-vencimientos-fi/commercial/maturities/export`, {
        method: "post",
        config: {
            responseType: "blob",
        },
        expectedType: "Blob",
        body
    });
}

export const exportPurchaseSaleOperations = (fundProcessId: string): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient(`saf-vencimientos-fi/commercial/maturities/migration/transfers/${fundProcessId}/export`, {
        method: "post",
        config: {
            responseType: "blob",
        },
        expectedType: "Blob"
    });
}

export const getCapitalInfoDecision = (fundProcessId: Number, amount: Number): Promise<BaseResponse<ICapitalClientResponse>> => {
    return httpClient(`saf-vencimientos-fi/commercial/maturities/capital/${fundProcessId}?capitalAmount=${amount}`, {
        method: "get"
    });
}


export const getCapitalInfoRenovationSaf = (renovationFundId: Number, amount: Number): Promise<BaseResponse<ICapitalClientResponse>> => {
    return httpClient(`saf-vencimientos-fi/commercial/maturities/renovation-saf/capital/${renovationFundId}?capitalAmount=${amount}`, {
        method: "get"
    });
}

export const generatePreliminarySchedule = (request: IGenerateScheduleRequest): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient(`saf-vencimientos-fi/commercial/maturities/${request.idFundProcess}/preliminary-schedule?codSaf=${request.codSaf}&amount=${request.amount}`, {
        method: "get",
        config: {
            responseType: "blob",
        },
        expectedType: "Blob"
    });
}

export const generatePreliminarySchedulev2 = (request: ICapitalClientResponse): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient(`saf-vencimientos-fi/commercial/maturities/schedule/pdf`, {
        method: "post",
        body: request,
        config: {
            responseType: "blob",
        },
        expectedType: "Blob"
    });
}

export const getClientAccountSaf = (codSaf: number, currencyId: number): Promise<BaseResponse<IClientAccountInfoResponse>> => {
    return httpClient(`saf-vencimientos-fi/commercial/maturities/account?codSaf=${codSaf}&currencyId=${currencyId}`, {
        method: "get"
    });
}

export const getRenovationSafAvailableFunds = (fundDecisionId: number, user: string): Promise<BaseResponse<IAvailableFundRenovResponse[]>> => {
    return httpClient(`saf-vencimientos-fi/commercial/decisions/${fundDecisionId}/renovation-saf?username=${user}`, {
        method: "get"
    });
}

export const saveClientDecision = (body: IRegisterOperationRequest): Promise<BaseResponse<String>> => {
    return httpClient(`saf-vencimientos-fi/commercial/maturities/${body.idClientDecision}/decision`, {
        method: "post",
        body
    });
}

export const getClientDecisionById = (clientDecisionId: number): Promise<BaseResponse<IClientDecisionResponse>> => {
    return httpClient(`saf-vencimientos-fi/commercial/maturities/${clientDecisionId}/decision`, {
        method: "get"
    });
}

export const uploadVoucher = (request: IVoucherRequest): Promise<BaseResponse<IVoucherSaveResponse>> => {

    let urlParams = new URLSearchParams()
    urlParams.append("accountBankId", request.account)
    urlParams.append("depositFormId", request.depositMethod)
    urlParams.append("depositAmount", String(request.amount))
    urlParams.append("receiptOperationNumber", request.operationNumber)
    urlParams.append("username", request.username)
    urlParams.append("idClientDecision", String(request.idClientDecision))

    const body = new FormData();
    body.append("voucherFile", request.file);

    return httpClient(`saf-vencimientos-fi/commercial/vouchers/upload?${urlParams.toString()}`, {
        method: "post",
        body,
        config: {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    });
}

export const getVouchersByDepositIds = (request: IGetDepositsRequest): Promise<BaseResponse<IVoucherResponse[]>> => {
    return httpClient(`saf-vencimientos-fi/commercial/vouchers/by-ids?fundCode=${request.fundCode}`, {
        method: "post",
        body: request.depositIds
    });
}

export const getDepositFormTypes = (): Promise<BaseResponse<IAccountTypeResponse[]>> => {
    return httpClient(`saf-vencimientos-fi/bank/deposit-methods`, {
        method: "get"
    });
}

export const downloadVoucher = (depositId: number): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient(`saf-vencimientos-fi/commercial/vouchers/${depositId}/download`, {
        method: "get",
        config: {
            responseType: "blob",
        },
        expectedType: "Blob"
    });
}

export const deleteVoucherByIds = (depositIds: number[]): Promise<BaseResponse<String>> => {
    return httpClient(`saf-vencimientos-fi/commercial/vouchers`, {
        method: "delete",
        body: depositIds
    });
}

export const getDepositPreviewUrl = (depositId: number) => {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL;
    return `${baseUrl}saf-vencimientos-fi/commercial/vouchers/${depositId}/download?view=true`;
};

export const getValidateAccountByCCI = (request: IValidateAccountRequest): Promise<BaseResponse<IClientAccountInfoResponse>> => {
    return httpClient(`saf-vencimientos-fi/commercial/maturities/validate-account`, {
        method: "post",
        body: request
    });
}

export const getAvailableQuotesByFund = (fundCode: string, invDate: string): Promise<BaseResponse<IAvailableQuotesResponse>> => {
    return httpClient(`saf-vencimientos-fi/commercial/maturities/renovation-saf/fund-quotas?fundCode=${fundCode}&investmentDate=${invDate}`, {
        method: "get"
    });
}

export const getDocumentTypes = (): Promise<BaseResponse<IAccountTypeResponse[]>> => {
    return httpClient(`saf-vencimientos-fi/bank-account/document-types`, {
        method: "get"
    });
}

export const getAccountForDeposits = (fundCode: number): Promise<BaseResponse<IAccountBankResponse[]>> => {
    return httpClient(`saf-vencimientos-fi/operative-fund/accounts-for-deposits/${fundCode}`, {
        method: "get"
    });
}

export const validateOperationNumVoucher = (opeNumber: string): Promise<BaseResponse<any>> => {
    return httpClient(`saf-vencimientos-fi/commercial/vouchers/validate-operation-number?operationNumber=${opeNumber}`, {
        method: "get"
    });
}

export const getQuotesByClientAndFund = (request: IClientQuotesRequest): Promise<BaseResponse<number>> => {
    return httpClient(`saf-vencimientos-fi/commercial/investors/${request.codsaf}/quotas?fund_code=${request.fundCode}&fecha=${request.payrollDate}`, {
        method: "get"
    });
}

export const updateExpirationManageState = (request: IExpirationStateRequest): Promise<BaseResponse<string>> => {
    return httpClient(`saf-vencimientos-fi/commercial/maturities/${request.manageId}/decision/status`, {
        method: "post",
        body: request
    });
}

/* *************************** Services para Contratos *************************** */
export const getContractsByDecision = (clientDecisionId: number): Promise<BaseResponse<IContractResponse[]>> => {
    return httpClient(`saf-vencimientos-fi/commercial/contracts/decision/${clientDecisionId}`, {
        method: "get"
    });
}

export const getDownloadContractTemplate = (contractId: number): Promise<{ data: Blob; headers: Record<string, string> }> => {
    return httpClient(`saf-vencimientos-fi/commercial/contracts/${contractId}/pdf`, {
        method: "get",
        config: {
            responseType: "blob",
        },
        expectedType: "Blob"
    });
}

export const uploadSignedContract = (request: IContractRequest): Promise<BaseResponse<string>> => {

    const body = new FormData();
    body.append("contractFile", request.file);

    return httpClient(`saf-vencimientos-fi/commercial/contracts/${request.contractId}/upload`, {
        method: "post",
        body,
        config: {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        }
    });
}

export const showPreviewSignedContract = (contractId: number) => {
    const baseUrl = process.env.NEXT_PUBLIC_API_URL;
    return `${baseUrl}saf-vencimientos-fi/commercial/contracts/${contractId}/download?view=true`;
}

export const appproveSignedContract = (request: IContractStateRequest): Promise<BaseResponse<string>> => {
    return httpClient(`saf-vencimientos-fi/commercial/contracts/${request.contractId}/status`, {
        method: "put",
        body: request
    });
}

export const updateDecisionStatusContract = (decisionId: number): Promise<BaseResponse<string>> => {
    return httpClient(`saf-vencimientos-fi/commercial/contracts/decision/${decisionId}/status`, {
        method: "put"
    });
}

export const migrateToInvestment = (request: number[]): Promise<BaseResponse<string>> => {
    return httpClient(`saf-vencimientos-fi/commercial/maturities/migration/massive`, {
        method: "post",
        body: request
    });
}