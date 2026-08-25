import { AppliedOperationsReportRow } from "./applied-operations-report-row.interface";

export interface ListAppliedOperationsReportResponse {
  content: AppliedOperationsReportRow[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}