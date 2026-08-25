export type JobState = "PENDING" | "RUNNING" | "COMPLETED" | "FAILED" | "CANCELLED";
export type ResultType = "GAIN" | "LOSS" | "NEUTRAL";
export type CompanyState = "PENDING" | "RUNNING" | "COMPLETED" | "FAILED";

export interface ExchangeRateInfo {
  source: string;
  purchaseRate: number;
  saleRate: number;
  currencyType: number;
  currencyDescription: string;
}

export interface CompanyStatus {
  companyCode: number;
  library: string;
  companyName: string | null;
  state: CompanyState;
  progress: number;
  totalAccounts: number;
  processedAccounts: number;
  entriesGenerated: number;
  totalDebit: number;
  totalCredit: number;
  difference: number;
  resultType: ResultType;
  errorMessage: string | null;
  executionTime: string;
  startTime: string;
  endTime: string;
}

export interface ConsolidatedSummary {
  totalAccounts: number;
  totalEntries: number;
  totalDebit: number;
  totalCredit: number;
  companiesWithGain: number;
  companiesWithLoss: number;
  companiesNeutral: number;
}

export interface ExchangeAdjustmentJobResponse {
  jobId: string;
  state: JobState;
  overallProgress: number;
  totalCompanies: number;
  completedCompanies: number;
  failedCompanies: number;
  pendingCompanies: number;
  exchangeRateInfo: ExchangeRateInfo;
  companyStatuses: CompanyStatus[];
  consolidatedSummary: ConsolidatedSummary;
  errors: string[];
  startTime: string;
  endTime: string;
  elapsedTime: string;
  estimatedTimeRemaining: string;
}