export interface IFundExpConfigFiltersRequest {
  anio?: string;
  mes?: string;
}

export interface ISaveFundExpirationRequest {
  fundProcessConfigId?: number;
  //fundCode: number;
  processCatalogId: number;
  startDate: string;
  endDate: string;
  /*rate: number;
  term: number;
  expirationDate: string*/
}

export interface IStateUpdateFundExpRequest {
  stateId?: string;
  fundProcessId?: number;
}

export interface IUpdateAgentMethodFundExpRequest {
  idFundForm?: number;
  agentIds?: number[];
}

export interface IUpdateStatusMethodFundExpRequest {
  fundMethodId?: number;
  enabled: string
}

export interface IUpdateStatusOptionConfigRequest {
  optionConfigId: number;
  enabled: string
}

export interface ISaveRenovationSAFRequest {
  fundDecisionId: number,
  renovationId: number,
  "fundCode": number,
  "investmentDate": string,
  "accountCode": number,
  "agentIds": number[]
}

export interface IFundDecAccountUpdateRequest {
  fundDecisionId?: number;
  bankAccountId?: number;
}

export interface IDeleteRenovFundRequest {
  fundDecisionId?: number;
  renovFundConfigId?: number;
}

export interface IOptionPaySaveRequest {
  optionConfigId: number,
  "agentIds": number[],
  "bankAccountId": number,
  "enabled"?: string
}

export interface IFundExpConfigDto {
  fondoConfigId: string;
  codFondo: string;
  nomFondo: string;
  fechaInicio?: string;
  fechaFin?: string;
  procesoId?: string;
  estado?: string;
  investmentDate?: string;
  quoteValue?: number;
}

export interface IFundExpMainConfigDto {
  fundProcessId: string,
  fundCode: string;
  fundName: string;
  rate?: string;
  term?: string;
  expirationQuote?: string;
  paymentDate?: string;
  expirationDate?: string;
}

export interface IFundExpConfigResponse {
  "id": number,
  "processCatalogId": number,
  "processCatalogDescription": string,
  "startDate": string,
  "endDate": string,
  "status": string,
  "statusDescription": string,
  quoteValue: number,
  investmentDate: string
}

export interface IFundExpFullConfigResponse {
  "id": number,
  "fundCode": number,
  "processCatalogId": number,
  "processCatalogDescription": string,
  "paymentDate": string,
  "expirationQuoteValue": number,
  "startDate": string,
  "endDate": string,
  "status": string,
  "fundName": string,
  "placementType": string,
  "utilityDistribution": string,
  "rate": number,
  "term": number,
  "expirationDate": string,
  "durationDate": string,
  "nominalQuotaValue": number,
  "statusDescription": string,
  "investmentDate": string,
  "investmentQuoteValue": number
}

export interface IFundExpInfoViewResponse {
  fundProcessId: string | null;
  fundCode: string;
  fundName: string;
  placementType: string;
  utilityDistribution: string;
  rate: string;
  term: string;
  expirationDate: string;
  durationDate: string;
  nominalQuotaValue: string;
  expirationQuote: string;
  paymentDate: string;
  statusId: string;
}

export interface IFundExpAccountsResponse {
  id?: number,
  accountHolderName: string,
  currencyId: number,
  ruc: string,
  accountNumber: string,
  cci: string,
  sabIntermediation: string,
  alias: string,
  bankId: string,
  bankName?: string,
  bankNameLong?: string,
  accountTypeCode: string,
  accountTypeDescriptionShort?: string,
  accountTypeDescriptionLong?: string
}

export interface IFundExpCatalogResponse {
  id: number;
  type: string;
  name: string;
  parentId: number;
  description: string
}

export interface IBankFundResponse {
  id: number;
  shortName: string;
  longName: string
}

export interface IFundExpMethodResponse {
  id: number,
  fundDecisionId: number,
  fundDecisionName: string,
  fundDecisionDescription: string,
  formCatalogId: number,
  formCatalogName: string,
  formCatalogDescription: string,
  enabled: string,
  agents: IFundExpMethodAgent[]
}

export interface IFundExpDecisionResponse {
  id: number,
  decisionCatalogId: number,
  decisionCatalogName: string,
  decisionCatalogDescription: string
}

export interface IFundExpAdditionalConfigRequest {
  fundProcessId: number,
  investmentDate: string,
  investmentQuoteValue: number
}

export interface IAvailableFundRenovResponse {
  id: number,
  fundDecisionId: string,
  bankName: string,
  bankAccountNumber: string,
  accountCode: number,
  investmentDate: string,
  availableFundName: string,
  availableFundCode: number,
  distributorIds: number[]
  valueQuote: number
}

export interface IOptionsPaymentResponse {
  id: number,
  optionCatalogId: number,
  optionCatalogName: string,
  optionCatalogDescription: string,
  enabled: string,
  agents: number[],
  accountName: string,
  accountAlias: string,
  accountId: number
}

export interface IOptionsCommercialResponse {
  id: number,
  optionCatalogId: number,
  optionCatalogName: string,
  optionCatalogDescription: string,
  enabled: string,
  bankAccountId: number
}

export interface IFundExpMethodAgent {
  id?: number,
  agentId: number,
  agentName: string
}

export interface IAccountFundResponse {
  accountCode: number,
  accountNumber: string
  accountType: string
  currency: string
  bankName: string
}

export interface IFundSelectOption {
  fundName: string,
  fundCode: number
}

export interface IFundDecisionAccountResponse {
  id: number,
  bankAccountId: number,
  bankAccountRuc: string,
  bankAccountHolderName: string,
  bankAccountCci: string,
  bankAccountCurrencyId: number,
  bankAccountAccountNumber: string
  bankShortName: string,
  bankLongName: string,
  accountType: string
}

export interface IMaturityFundUploadResponse {
  fundCode: number;
  closedDate: string;
  processedQuantity: number;
}

export interface IAccountTypeResponse {
  codtab: string;
  descriptionShort: string;
  descriptionLong: string;
}