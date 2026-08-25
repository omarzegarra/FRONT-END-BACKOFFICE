import { createSelectAdapter } from "@global/adapters/create-select-adapter";
import { ClientFundExpFormSchema, DepositRenovationSchema } from "../schema/client-fundexp.schema";
import { IClientAccountInfoResponse, IClientFundExpFiltersRequest, IOptionFiltersResponse, IVoucherRequest } from "../interfaces/client-fundexp.interface";
import { isEmptyValue, unFormattedStringToNumber } from "modules/public-funds/utils/formatUtils";
import { IAvailableFundRenovResponse, IFundExpAccountsResponse, IFundExpDecisionResponse, IFundExpMethodResponse, IOptionsCommercialResponse, IOptionsPaymentResponse } from "../../adm-fund-expiration/interfaces/fund-expiration.interface";
import { FUNDEXPIRATIONS_KIND_FILTERS } from "../const";

export const formatToSelectOption = (data: IOptionFiltersResponse[]) : any =>  {
  return data.map(item => {
    return {
      value: String(item.id),
      label: item.kind === FUNDEXPIRATIONS_KIND_FILTERS.INVESTMENT_FUND 
        ? item.description
        : item.id + " - " + item.description
    }
  })
}

export const formatToDepositMethodOptions = createSelectAdapter("descriptionLong", "codtab");

export const schemaToClientFundRequest = (data: ClientFundExpFormSchema): IClientFundExpFiltersRequest => {
  return {
    fundProcessId: Number(data.invFund),
    distributorCode: isEmptyValue(data.distAgent) ? null : Number(data.distAgent),
    functionaryCode: isEmptyValue(data.functionary) ? null : Number(data.functionary),
    participantCode: isEmptyValue(data.client) ? null : Number(data.client),
    statusId: isEmptyValue(data.status) ? null :  Number(data.status),
    fundExpirationDate: isEmptyValue(data.expirationDate) ? null : data.expirationDate
  }
};

export const transformRequestToFilterSchema = (data: IClientFundExpFiltersRequest): ClientFundExpFormSchema => {
  return {
    invFund: String(data.fundProcessId),
    distAgent: isEmptyValue(data.distributorCode) ? "" : String(data.distributorCode),
    functionary: isEmptyValue(data.functionaryCode)  ? "" : String(data.functionaryCode),
    client: isEmptyValue(data.participantCode)  ? "" : String(data.participantCode),
    status: isEmptyValue(data.statusId) ? "" : String(data.statusId),
    expirationDate: isEmptyValue(data.fundExpirationDate) ? "" : data.fundExpirationDate
  };
};

export const formatToSelectOptionDecisions = (data: IFundExpDecisionResponse[]) : any =>  {
  return data.map(item => {
    return {
      value: String(item.decisionCatalogId),
      label: item.decisionCatalogDescription,
      data: item
    }
  })
}

export const formatToSelectOptionForms = (data: IFundExpMethodResponse[]) : any =>  {
  return data.map(item => {
    return {
      value: String(item.formCatalogId),
      label: item.formCatalogDescription,
      data: item
    }
  })
}

export const formatToSelectOptionsProcess = (data: IOptionsCommercialResponse[]) : any =>  {
  return data.map(item => {
    return {
      value: String(item.id),
      label: item.optionCatalogDescription,
      data: item
    }
  })
}

export const formatToSelectAvailableFunds = (data: IAvailableFundRenovResponse[]) : any =>  {
  return data.map(item => {
    return {
      value: String(item.availableFundCode),
      label: item.availableFundName,
      data: item
    }
  })
}

export const depositSchemaToVoucherRequest = (data: DepositRenovationSchema, username: string, clientDecisionId: number): IVoucherRequest => ({
    operationNumber: data.depositNumber,
    account: data.bankAccount,
    depositMethod: data.depositMethod,
    amount: unFormattedStringToNumber(data.amount),
    file: data.file,
    idClientDecision: clientDecisionId,
    username,

});

export const adaptBankAccountToAccountInfo = (bank: IFundExpAccountsResponse): IClientAccountInfoResponse => ({
    cci: bank.cci,
    holderName: bank.accountHolderName,
    bankName: bank.bankNameLong ?? '',
    bankId: Number(bank.bankId),
    accountNumber: bank.accountNumber,
    currencyId: String(bank.currencyId),
    currencyName: '',
    accountTypeId: bank.accountTypeCode,
    accountTypeName: '',
    documentType: '6',
    documentNumber: bank.ruc
})