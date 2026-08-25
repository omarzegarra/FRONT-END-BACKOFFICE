export interface ApiContactForm {
  isVisible: boolean;
  companyName: string;
  title: string;
  phone: string;
  whatsapp: string;
  address: string;
  buttonText: string;
  confirmationTitle: string;
  confirmationMessage: string;
  destinationEmails: string[];
}

export interface ApiWorkWithUsForm {
  id?: number;
  isVisible: boolean;
  title: string;
  description: string;
  submitButtonText: string;
  buttonUrl: string;
  imageUrl: string | null;
}

export interface ApiFormsSettingsData {
  id?: number;
  companyId: number;
  contactForm: ApiContactForm;
}

export const FORMS_COMPANY_KEY_TO_ID: Record<string, number> = {
  sab: 1,
  saf: 2,
  st: 3,
  corfi: 4,
};

export const FORMS_COMPANY_ID_TO_KEY: Record<number, string> = {
  1: "sab",
  2: "saf",
  3: "st",
  4: "corfi",
};

export interface ApiFormsSettingsResponse {
  status: "SUCCESS" | "FAILED";
  message: string;
  data: ApiFormsSettingsData;
}

export interface ApiWorkWithUsSettingsResponse {
  status: "SUCCESS" | "FAILED";
  message: string;
  data: ApiWorkWithUsForm;
}

export interface ApiGrupoCorilForm {
  id?: number;
  contactFormVisible: boolean;
  logoVisible: boolean;
  logoUrl: string;
}

export interface ApiGrupoCorilSettingsResponse {
  status: "SUCCESS" | "FAILED";
  message: string;
  data: ApiGrupoCorilForm;
}

export interface ApiFormsSettingsCombinedResponse {
  contact: ApiFormsSettingsResponse;
  workWithUs: ApiWorkWithUsSettingsResponse;
  coril: ApiGrupoCorilSettingsResponse;
}
