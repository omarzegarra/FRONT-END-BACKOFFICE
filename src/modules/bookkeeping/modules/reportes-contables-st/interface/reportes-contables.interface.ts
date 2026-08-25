import { ReportKey } from "../const";

export interface ReportItem {
  key: ReportKey;
  label: string; 
  group: string;
}

export interface ReportesContablesContext {
  cocompanyName: string;
  companyCode: number;
  periodo: string;
}