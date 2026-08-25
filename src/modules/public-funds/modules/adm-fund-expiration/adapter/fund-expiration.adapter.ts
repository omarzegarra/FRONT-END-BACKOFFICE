import { createSelectAdapter } from "@global/adapters/create-select-adapter";
import { IAccountFundResponse, IAvailableFundRenovResponse, IFundExpAccountsResponse, IFundExpConfigDto, IFundExpConfigResponse, IFundExpInfoViewResponse, IFundExpMainConfigDto, IFundExpMethodResponse, IFundSelectOption, IOptionPaySaveRequest, IOptionsPaymentResponse, ISaveFundExpirationRequest, ISaveRenovationSAFRequest, IUpdateStatusMethodFundExpRequest } from "../interfaces/fund-expiration.interface";
import { AccountFundExpFormSchema, AvailableFundFormSchema, FundExpFormSchema, FundExpMainFormSchema, OptionPaymentFormSchema } from "../schema/fund-expiration.schema";
import { isEmptyValue } from "modules/public-funds/utils/formatUtils";
import { IAccountBankResponse } from "../../clients-fund-expiration/interfaces/client-fundexp.interface";

export const formatToSelectCatalog = createSelectAdapter("description", "id");

export const formatToSelectBanks = createSelectAdapter("longName", "id");

export const formatToSelectFundsAvailable = (data: IFundSelectOption[]): any => {
  return data.map((item, i) => {
    return {
      label: item.fundCode + " - " + item.fundName,
      value: String(item.fundCode)
    }
  })
};

export const formatToSelectAccountsFunds = (data: IAccountFundResponse[]): any => {
  return data.map((item, i) => {
    return {
      label: item.bankName + " : " + item.accountNumber,
      value: String(item.accountCode)
    }
  })
};

export const formatToSelectAccountsByType = (data: IFundExpAccountsResponse[]) => {
  return data.map((item) => {
    return {
      label: item.alias,
      value: String(item.id),
      data: item
    }
  })
};

export const formatToSelectAccountBank = (data: IAccountBankResponse[]) => {
  return data.map((item) => {
    return {
      label: item.account + " - " + item.bankLongName,
      value: String(item.accountBankId),
      data: item
    }
  })
};

export const formatToSelectAccountTypes = createSelectAdapter("descriptionShort", "codtab");

export const mapperToRegisterFormExp = (data: IFundExpConfigDto): FundExpFormSchema => {
  return {
    proceso: String(data.procesoId) ?? "",
    fechaInicio: data.fechaInicio ?? "",
    fechaFin: data.fechaFin ?? ""
  };
};

export const mapperToFundFormExpMainSchema = (data: IFundExpMainConfigDto): FundExpMainFormSchema => {
  return {
    rate: !isEmptyValue(data.rate) ? data.rate : "",
    term: data.term ?? "",
    expirationQuote: !isEmptyValue(data.expirationQuote) ? data.expirationQuote : "",
    expirationDate: data.expirationDate ?? "",
    paymentDate: data.paymentDate ?? "",
  };
};

export const mapperToFundExpSave = (data: FundExpFormSchema, fondoConfigDto: IFundExpConfigDto): ISaveFundExpirationRequest => {
  return {
    fundProcessConfigId: fondoConfigDto.fondoConfigId !== null ? Number(fondoConfigDto.fondoConfigId)  : null,
    processCatalogId: Number(data.proceso),
    startDate: data.fechaInicio,
    endDate: data.fechaFin
  };
};

export const mapperToOptionConfigSave = (data: OptionPaymentFormSchema, optionConfigId: number): IOptionPaySaveRequest => {
  return {
    optionConfigId: optionConfigId,
    agentIds: data.agents,
    bankAccountId: !!data.account ? Number(data.account) : null
  };
};

export const mapperToAccountFundExpSave = (data: AccountFundExpFormSchema, id: number): IFundExpAccountsResponse => {
  return {
    id: id,
    accountHolderName: data.titular,
    currencyId: Number(data.moneda),
    ruc: data.ruc,
    accountNumber: data.nroCuenta,
    cci: data.nroCci,
    sabIntermediation: data.beneficiary,
    accountTypeCode: data.accountType,
    alias: data.alias,
    bankId: data.banco
  };
};

export const mapperToAccountFundExpSchema = (data: IFundExpAccountsResponse): AccountFundExpFormSchema => {
  return {
    titular: data.accountHolderName,
    moneda: String(data.currencyId),
    ruc: data.ruc,
    nroCuenta: data.accountNumber,
    nroCci: data.cci,
    beneficiary: data.sabIntermediation,
    accountType: data.accountTypeCode,
    alias: data.alias,
    banco: data.bankId
  };
};

export const mapperToFundExpMainConfigDto = (data: IFundExpInfoViewResponse): IFundExpMainConfigDto => {
  return {
    fundProcessId: data.fundProcessId ?? null,
    fundCode: data.fundCode,
    fundName: data.fundName,
    expirationDate: data.expirationDate,
    paymentDate: data.paymentDate,
    expirationQuote: data.expirationQuote,
    rate: data.rate,
    term: data.term
  };
};

export const mapperToUpdateStateMethodFund = (data: IFundExpMethodResponse): IUpdateStatusMethodFundExpRequest => {
  return {
    enabled: data.enabled,
    fundMethodId: data.id
  };
};

export const mapperToAvailableFundExpSchema = (data: IAvailableFundRenovResponse): AvailableFundFormSchema => {
  return {
    availableFund: String(data.availableFundCode),
    invesmentDate: data.investmentDate,
    valueQuote: String(data.valueQuote),
    account: String(data.accountCode),
    distributors: data.distributorIds.map(a => String(a))
  };
};

export const mapperToOptionPaymentSchema = (data: IOptionsPaymentResponse): OptionPaymentFormSchema => {
  return {
    option: String(data.optionCatalogId),
    account: String(data.accountId),
    agents: data.agents.map(a => String(a))
  };
};

export const mapperToFundExpConfigDto = (fundConfig: IFundExpConfigResponse, fundExpInfo: IFundExpInfoViewResponse): IFundExpConfigDto => {
  return {
    fondoConfigId: String(fundConfig?.id ?? fundExpInfo.fundProcessId),
    codFondo: fundExpInfo.fundCode,
    nomFondo: fundExpInfo.fundName,
    procesoId: String(fundConfig?.processCatalogId ?? ""),
    fechaInicio: fundConfig?.startDate ?? "",
    fechaFin: fundConfig?.endDate ?? "",
    estado: fundConfig?.status,
    investmentDate: fundConfig?.investmentDate ?? "",
    quoteValue: fundConfig?.quoteValue ?? null
  };
};

export const mapperToSaveAvailableFundRenov = (data: AvailableFundFormSchema, fundDecisionId: number, availableFund: IAvailableFundRenovResponse): ISaveRenovationSAFRequest => {
  return {
    fundDecisionId: fundDecisionId,
    renovationId: !!availableFund ? availableFund.id : null,
    accountCode: Number(data.account),
    agentIds: data.distributors,
    fundCode: Number(data.availableFund),
    investmentDate: data.invesmentDate
  };
};