export interface IOptionFiltersResponse {
  id: string;
  description: string;
  kind: string;
}

export interface IParamFiltersRequest {
  kind: string;
  idDistributor?: string;
  username?: string;
  idOfficer?: string
}

export interface IClientFundExpFiltersRequest {
  fundProcessId: number,
  distributorCode: number,
  functionaryCode: number,
  participantCode: number,
  statusId: number,
  fundExpirationDate: string
}

export interface IFilterColumnFundExp {
  data: IClientFundExpirationResponse[];
  toggleSelectAllRows?: (clients: IClientFundExpirationResponse[]) => void;
  checkedValue?: boolean;
}

export interface IClientFundExpirationResponse {
  clientManageId: number,
  functionaryCode: number,
  functionaryName: string,
  clientCode: number,
  clientSabCode: number,
  clientName: string,
  fundCode: number,
  fundName: string,
  fundExpirationDate: string,
  currencyId: string,
  currencyName: string,
  amount: number,
  netInterest: number,
  netAmount: number,
  status: string,
  processCatalogCode: number,
  processName: string,
  decisionCatalogCode: number,
  decisionName: string,
  methodCatalogCode: number,
  methodName: string,
  fundProcessId: number,
  manageable: boolean,
  statusObservation: string,
  contractStatusCode: number,
  transferLetter: number,
  contractObservationCount: number
}

/****** INTERFACES PARA FLUJOS DECISION **************/

export interface IDetailComponentRules {
  title1: string,
  amountType: string, //amount | netInterest | netAmount
  showCapitalLabel: boolean,
  titleAmountLabel?: string,
  title2?: string,
  showAmountInput: boolean,
  showRenovationSafType?: boolean,
  showVoucherManagement: boolean,
  isWithdrawalOperation?: boolean,
  showAllOperationTypes?: boolean,
  showGenerateScheduleButton?: boolean,
  showDeleteCardButton?: boolean
}

export interface IDetailComponentConfig {
  detailComponent: React.ComponentType<any>,
  componentRules: IDetailComponentRules
}

export interface IDecisionPanelConfig {
  mainComponent: React.ComponentType<any>,
  mainDescription: string,
  showAddAmount?: boolean,
  detailComponents: IDetailComponentConfig[]
}

/* ********************************************** */

export interface ICapitalClientResponse {
  fundCode: number,
  term: number,
  fundRate: number,
  utilityDistribution: string,
  minimumQuota: number,
  investmentDate: string,
  quoteValue: number,
  capitalAmount: number,
  purchasedQuotas: number,
  refundAmount: number,
  investmentAmount: number,
  initialAmount?: number,
  codSaf: number
}

export interface IGenerateScheduleRequest {
  idFundProcess: number,
  codSaf: number,
  amount: number
}

export interface IGenScheduleRenovationSafRequest {
  idRenovationFund: number,
  codSaf: number,
  amount: number
}

export interface IVoucherRequest {
  operationNumber: string,
  account: string,
  depositMethod: string,
  amount: number,
  file: File,
  username: string
  idClientDecision: number
}

export interface IContractRequest {
  contractId: number,
  file: File
}

export interface IVoucherResponse {
  id: number,
  account: string,
  bankLongName: string,
  bankShortName: string,
  depositMethod: string,
  amount: number
  operationNumber: string,
  voucherFile: string,
  fundAccountId: number,
  depositFormId: number
}

export interface IVoucherSaveResponse {
  id: number
}

export interface IClientAccountInfoResponse {
  valid?: boolean,
  message?: string,
  cci: string,
  holderName: string,
  bankName: string,
  bankId: number
  accountNumber: string,
  currencyId: string,
  currencyName: string,
  accountTypeId: string,
  accountTypeName: string,
  documentType: string,
  documentNumber: string,
  holderValidation?: IHolderAccountValidation
}

export interface IHolderAccountValidation {
  success: boolean,
  message: string
}

export interface IClientQuotesRequest {
  codsaf: number;
  fundCode: string;
  payrollDate: string;
}

export interface IExpirationStateRequest {
  manageId: number;
  statusCode: number;
  observation: string;
  username?: string
}

export interface IContractStateRequest {
  contractId: number;
  statusCode: number;
  observation: string;
}

/* ***************** INTERFACES FOR SAVE ***************** */

export interface IRegisterOperationRequest {
  idClientDecision: number;
  idFundForm: number;
  username: string;
  investments?: IInvestment[];
  withdrawals: IWithdrawal[];
}

export interface IInvestment {
  assetType?: string;
  fundCode?: number;
  operationDate: string;
  quotas?: number;
  utilityDistribution?: string,
  minimumQuota?: number,
  simulatedQuotaValue?: number;
  simulatedTerm?: number;
  simulatedTea?: number;
  investedAmount: number;
  incrementAmount?: number;
  refundAmount?: number;
  institutionalAccountId?: string;
  deposits?: IDeposit[];
}

export interface IDeposit {
  id: number;
  bind: boolean;
  noDelete?: boolean;
}

export interface IWithdrawal {
  withdrawalAmount: number;
  idWithdrawalOption: number;
  destinationAccountTypeId: number;
  destinationAccount: string;
  cciNumber: string;
  holderName: string;
  bankName: string;
  currencyCode: string;
  documentType: string;
  documentNumber: string;
}

export interface IClientDecisionResponse {
  id: number,
  decision: string,
  form: string,
  idProcess: number,
  codSaf: number,
  quotes: number,
  status: string,
  registrationDate: string,
  modificationDate: string,
  capitalAmount: number,
  utilityAmount: number,
  officerCode: number,
  quotaValueCpp: number,
  dateCpp: string,
  idFundProcess: number,
  idFundForm: number,
  idFundDecision: number,
  investments: IInvestment[],
  withdrawals: IWithdrawal[]
}

export interface IClientDecisionResponse {
  id: number,
  decision: string,
  form: string,
  idProcess: number,
  codSaf: number,
  quotes: number,
  status: string,
  registrationDate: string,
  modificationDate: string,
  capitalAmount: number,
  utilityAmount: number,
  officerCode: number,
  quotaValueCpp: number,
  dateCpp: string,
  idFundProcess: number,
  idFundForm: number,
  idFundDecision: number,
  investments: IInvestment[],
  withdrawals: IWithdrawal[]
}

export interface IValidateAccountRequest {
  accountNumber: string,
  bankCode?: string,
  countryCode: string,
  codsaf?: number
}

export interface IAccountPrometheoResponse {
  account_currency: string
  account_number: string
  account_type: string
  bank_code: string
  bank_name: string
  beneficiary_name: string
  branch_code: string
  country_code: string
  document_number: string
  document_type: string
  message: string
  valid: boolean
}

export interface IValidAmountErrors {
  errorType: string
  isValidAmount: boolean
  errorMesage: string
}

export interface ITotalValidationErrors {
  index: number
  validations: IValidAmountErrors[]
}

export interface IAvailableQuotesResponse {
  quotas: number,
  block: number,
  operationType: string,
  fundCode: number
}

export interface IAccountBankResponse {
  accountBankId: string,
  currency: string,
  account: string,
  bankShortName: string,
  bankLongName: string
}

export interface IGetDepositsRequest {
  fundCode: number,
  depositIds: number[]
}

export interface IContractResponse {
  id: number,
  idInvestment: number,
  contractType: number,
  fundCode: number,
  fundName: string,
  date: string,
  individualStatus: string,
  individualStatusId: number,
  observation: string,
  fileExists: boolean
}