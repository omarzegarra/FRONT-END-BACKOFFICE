export interface ICustomerInformation {
  accountName: string;
  holder: Holder | null;
  beneficiaries: Holder[] | null;
  proxies: Holder[] | null;
}

export interface Holder {
  foreign: boolean;
  documentType: string;
  documentTypeDescription: string;
  personalData: PersonalData;
  searchResult: SearchResult;
  inspectorResult: InspectorResult;
  sentinelResult: SentinelResult;
}

export interface SearchResult {
  moneyLaunderingMatch: boolean;
  moneyLaunderingPaths: string[];
  complaintsMatch: boolean;
  complaintsPaths: string[];
  corruptionMatch: boolean;
  corruptionPaths: string[];
  listLA: FilesListDetails[];
  listD: FilesListDetails[];
  listC: FilesListDetails[];
}

export interface FilesListDetails {
  route: string;
  code: string;
  uri: string;
  group: string;
}

export interface PersonalData {
  document: string;
  maritalStatus: null | string;
  gender: null | string;
  documentIssueDate: string;
  documentExpirationDate: string;
  birthDate: string;
  fullName: string;
  analysisDate : string;
  nationality: null | string;
  isPep: boolean;
}

export interface InspectorResult {
  alertedListExists: boolean;
  hasConflict: boolean;
  reasonAlerted: string;
  alertedLists: IInspektorAlertList[];
  alertedOwnListExists: boolean;
  alertedOwnLists: IInspektorAlertList[];
  alertedOwnMotivo: string;
}

export interface IInspektorAlertList {
  idGroup: string;
  groupName: string;
  listTypeName: string;
  querySource: string;
  personType: string;
  alias: string;
  crime: string;
  zone: string;
  link: string;
  otherInformation: string;
}

export interface SentinelResult {
  creditScore: string;
  rating: string;
}
